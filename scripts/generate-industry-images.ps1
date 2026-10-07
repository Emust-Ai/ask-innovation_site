# Run from the project root. Uses local, ignored .env credentials and skips files
# that already exist, so interrupted runs can safely resume without extra calls.
$ErrorActionPreference = 'Stop'
$settings = @{}
Get-Content '.env' | ForEach-Object {
  if ($_ -match '^\s*(AI_IMAGE_API_KEY|AI_IMAGE_URL)=(.*)$') {
    $settings[$matches[1]] = $matches[2].Trim().Trim('"', "'")
  }
}
if (-not $settings.AI_IMAGE_API_KEY -or -not $settings.AI_IMAGE_URL) {
  throw 'AI_IMAGE_API_KEY and AI_IMAGE_URL are required in .env'
}

$scenes = [ordered]@{
  'fintech' = 'On the left an adult customer calls to ask about an insurance policy; on the right an insurance service representative at an office desk helps direct the enquiry to the right person. Include a simple shield motif but no currency, documents with writing, or promise of approval.'
  'marketplaces' = 'On the left a person using a phone to ask about a marketplace order; on the right a small business seller preparing a parcel at a worktable. An abstract conversation line connects them. Include a modest parcel and marketplace stalls, not brands.'
  'b2b-saas' = 'Two office colleagues communicate from different workspaces: one holds a phone, and the other sits beside a computer. A simple curved line connects them.'
  'public-sector' = 'A resident at home speaks on a phone to a helpful municipal service worker at a public information counter. A calm abstract conversation arc links them. The civic building interior has tall arched windows, simple pillars and a clock without numerals. No flags, seals, official symbols, papers, signs, posters or screens.'
  'education' = 'On the left an adult student contacts a school on a phone about enrollment; on the right a welcoming school office administrator at a desk with a stack of books and a simple campus window. An abstract conversation line connects them.'
  'beauty-wellness' = 'On the left a customer messages a beauty and wellness studio; on the right a salon receptionist at a welcoming counter with a small plant and beauty accessories, answering questions about visiting. An abstract conversation line connects them, no treatment claims.'
  'local-businesses' = 'On the left a neighborhood customer messages on a phone; on the right the owner of a small neighborhood bakery at a counter with a few tasteful baked goods, answering practical opening hours questions. An abstract conversation line connects them.'
  'automotive' = 'On the left a driver calls from home about a vehicle service; on the right an automotive service advisor in a neat workshop reception with a small car silhouette in the background. An abstract conversation line connects them, no technical diagnosis.'
  'pharmacies' = 'On the left a customer calls to ask when a pharmacy is open; on the right a pharmacy front-desk worker behind a welcoming counter with abstract shelves. An abstract conversation line connects them, no medication names, no prescriptions, no treatment advice.'
  'manufacturing' = 'On the left a purchasing manager calls about product documentation; on the right a friendly industrial support specialist at a desk with simple factory machinery silhouettes in the background. An abstract conversation line connects them.'
  'retail' = 'On the left a shopper messages a shop about a product; on the right a retail associate in a contemporary clothing and homewares store answers from behind a counter. A flowing conversation line connects them, no brand names.'
  'travel-hospitality' = 'On the left a traveler calls before a trip with a small suitcase beside them; on the right a welcoming hotel front desk worker ready to provide practical arrival information. A flowing conversation line connects them, no destination names.'
  'camping' = 'On the left an adult holidaymaker with a backpack uses a phone to ask a practical arrival question; on the right a welcoming campsite receptionist stands at a simple wooden reception hut. Pine trees, a small tent and a camper van silhouette establish the outdoor holiday setting. A flowing conversation line connects them; no booking confirmations or visible writing.'
  'food-restaurants' = 'On the left a guest messages a restaurant about opening hours; on the right a restaurant host near a neatly set dining table responds. A flowing conversation line connects them, no menus with writing and no food safety claims.'
  'logistics-delivery' = 'On the left a recipient calls about a parcel; on the right a helpful delivery coordinator at a worktable with parcels and a small delivery truck silhouette through a window. A flowing conversation line connects them, no tracking numbers.'
  'telecom' = 'On the left a home internet customer phones to ask for support; on the right a telecom customer service worker at a desk with a simple router shape and Wi-Fi arcs. A flowing conversation line connects them, no technical diagnosis.'
  'nonprofits' = 'A potential volunteer communicates with a community garden coordinator across two welcoming spaces, holding a phone while the coordinator stands near plants and gardening tools. No boxes, printed materials, signs or boards.'
}

$style = 'A refined flat editorial illustration for a human-centered technology company. Landscape 4:3 composition with two balanced vignettes in one scene. Warm natural people with appealing expressions and believable proportions, a gentle flowing line and a small abstract sage-green speech shape connecting the two sides. Restrained forest green, sage and warm cream colors, muted coral accents, subtle paper texture, sophisticated 2D shapes, clear hierarchy and generous negative space. Show helpful communication, not a guaranteed outcome. No screens or UI cards, no words, lettering or numerals, no logos, no watermark, no photo, no glossy 3D.'
$campingPrompt = 'Clean premium 2D editorial illustration in a contemporary paper-texture style, landscape 4:3. A cheerful adult camper with a backpack holds a mobile phone on the left; a welcoming campsite receptionist stands at a small timber cabin on the right. Between them a simple flowing green line suggests a helpful conversation. Pine trees, one canvas tent, a camper van in the distance. Forest green, sage, warm cream and muted coral. Calm spacious composition, believable human proportions, carefully drawn details. Absolutely no speech bubbles, no signs, no panels, no typography, no letters, no words, no numerals, no logos, no watermarks, no photorealism, no 3D.'
$url = $settings.AI_IMAGE_URL + $(if ($settings.AI_IMAGE_URL.Contains('?')) { '&' } else { '?' }) + 'api-version=preview'
New-Item -ItemType Directory -Path 'public/industries' -Force | Out-Null

foreach ($slug in $scenes.Keys) {
  $filename = if ($slug -eq 'public-sector') { 'public-sector-v2' } else { $slug }
  $path = "public/industries/$filename.jpg"
  if (Test-Path $path) { Write-Output "Already exists: $slug"; continue }
  $payload = @{
    model = 'FLUX.2-pro'
    prompt = if ($slug -eq 'camping') { $campingPrompt } else { "$($scenes[$slug]) $style" }
    width = 1024
    height = 768
    output_format = 'jpeg'
    num_images = 1
  } | ConvertTo-Json

  try {
    $response = Invoke-WebRequest -UseBasicParsing -Method Post -Uri $url -Headers @{ Authorization = "Bearer $($settings.AI_IMAGE_API_KEY)" } -ContentType 'application/json' -Body $payload -TimeoutSec 180
    $image = ($response.Content | ConvertFrom-Json).data[0].b64_json
    if (-not $image) { throw 'Image data not returned' }
    [IO.File]::WriteAllBytes((Join-Path (Get-Location) $path), [Convert]::FromBase64String($image))
    Write-Output "Generated: $slug"
  } catch {
    $status = if ($_.Exception.Response) { [int]$_.Exception.Response.StatusCode } else { 'network error' }
    Write-Warning "Failed: $slug ($status)"
    if ($_.Exception.Response) {
      $reader = [IO.StreamReader]::new($_.Exception.Response.GetResponseStream())
      $safeError = $reader.ReadToEnd() -replace [regex]::Escape($settings.AI_IMAGE_API_KEY), '[REDACTED]'
      Write-Warning $safeError.Substring(0, [Math]::Min($safeError.Length, 500))
    }
  }
  # The lowest FLUX.2-pro tier permits 15 calls/minute; leave ample headroom.
  Start-Sleep -Seconds 5
}

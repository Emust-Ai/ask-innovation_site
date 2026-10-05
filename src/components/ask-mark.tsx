export function AskMark({ className = '' }: { className?: string }) {
  return <svg className={className} viewBox="0 0 140 150" fill="none" aria-hidden="true" focusable="false">
    <path d="M8 8h61c2.5 0 4.4 2 4.1 4.5l-5 46.8c-.2 2.1-2 3.7-4.1 3.7H8a4 4 0 0 1-4-4V12a4 4 0 0 1 4-4Z" fill="currentColor" />
    <path d="M8 69h57c2.4 0 4.3 2 4 4.4l-8 56.2c-1.5 10.5-9.6 17.4-20.1 17.4H27c-12.7 0-23-10.3-23-23V73a4 4 0 0 1 4-4Z" fill="currentColor" />
    <path d="M82 8h24c15.2 0 27 12 27 27.2V143a4 4 0 0 1-4 4H70c-2.5 0-4.4-2.1-4.1-4.5l12-130.8C78.2 9.6 79.9 8 82 8Z" fill="currentColor" />
    <path d="M72 67h3l-6.4 60H66l6-60Z" fill="var(--ask-mark-accent, #A9D667)" />
  </svg>
}

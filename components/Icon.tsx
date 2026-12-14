const paths: Record<string, string> = {
  "Machine learning": "M4 6a2 2 0 1 0 4 0a2 2 0 1 0-4 0M4 18a2 2 0 1 0 4 0a2 2 0 1 0-4 0M16 12a2 2 0 1 0 4 0a2 2 0 1 0-4 0M8 7l8 4M8 17l8-4",
  "Language models": "M4 5h16v11H10l-5 4v-4H4zM8 9h8M8 12h5",
  "Sensing and embedded systems": "M7 7h10v10H7zM10 10h4v4h-4zM9 3v4M15 3v4M9 17v4M15 17v4M3 9h4M3 15h4M17 9h4M17 15h4",
  "Software engineering": "M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16",
  "Data engineering": "M4 6c0-4 16-4 16 0s-16 4-16 0v12c0 4 16 4 16 0V6M4 12c0 4 16 4 16 0",
  "Cloud and operations": "M7 18a4 4 0 0 1-.5-8a6 6 0 0 1 11.500-1.500a4.800 4.800 0 0 1-.5 9.500z",
};

export default function Icon({ name }: { name: string }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d={paths[name] ?? "M4 12h16M12 4v16"} />
    </svg>
  );
}

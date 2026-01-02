import { Typography } from "@material-tailwind/react";

export default function Footer() {
  return (
    <footer className="border-t py-6 text-center">
      <Typography className="text-sm text-gray-600">
        © {new Date().getFullYear()} Narendran
      </Typography>
    </footer>
  );
}

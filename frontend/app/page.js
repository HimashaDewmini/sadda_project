import Image from "next/image";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div
      className="h-screen flex flex-col justify-center items-center text-white bg-cover bg-center"
      style={{ backgroundImage: "url('/1.jpg')" }}
    >
      <h1 className="text-4xl font-bold">Welcome to Next.js!</h1>
      <p className="mt-4">Get started by editing <code>app/page.js</code>.</p>
    </div>
  );
}

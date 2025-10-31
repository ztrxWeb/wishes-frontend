import { Container } from "@/components/ui/container";
import Image from "next/image";
import Link from "next/link";


export default function Home() {
  return (
    <Container>
      <div className="h-screen flex items-center justify-center">
        <main className="text-center">
          <h1 className="text-7xl text-[#f53003]">Ваши Желания</h1>
          <p>Чтобы начать войдите или зарегистрируйтесь</p>
          <div className="mt-8 mb-3 flex items-center justify-center gap-4">
            <Link href="/register" className="text-center w-[150px] py-2 px-4 bg-[#21201c] rounded-xs text-amber-50">Регистрация</Link>
            <Link href="/login" className="text-center w-[150px] py-2 px-4 rounded-xs border border-gray-300 text-neutral-900 hover:border-neutral-900 hover:bg-neutral-900 hover:text-gray-300">Войти</Link>
          </div>
          <Link href="/wishes" className="text-gray-400 hover:text-gray-500">перейти к желаниям</Link>
        </main>
      </div>
    </Container>
  );
}

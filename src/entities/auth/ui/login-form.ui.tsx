"use client"
import React from "react";
import { Label } from "@/components/ui/label";
import Link from "next/link";

import { Input } from "@/components/ui/input";

import { useLogin } from "@/entities/auth/hooks/useLogin";

interface Props {
    className?: string;
    registerUrl?: string;
    label?: string;

}

export const LoginFormUi: React.FC<Props> = ({ className, registerUrl, label = 'Заголовок' }) => {
    const { register, handleSubmit, onSubmit, errors, isSubmitting } = useLogin()
    return (
        <div className={`${className} flex items-stretch flex-col sm:flex-row overflow-hidden shadow-xl bg-white rounded-lg`}>
            <form onSubmit={handleSubmit(onSubmit)} className="p-5 flex-1 grid gap-y-4">
                <div className="items-center sm:text-3xl text-xl text-neutral-900 font-medium " id='form-headering'>{label}</div>
                <div className="w-full grid gap-y-2" id="form-group-3">
                    <Label htmlFor="name">Имя</Label>
                    <Input {...register('name')} type="text" id="name" placeholder="Ваше имя" />
                    {errors.name && (
                        <span className="text-red-600">{errors.name.message}</span>
                    )}
                </div>
                <div className="w-full grid gap-y-2" id="form-group-1">
                    <Label htmlFor="email">E-mail</Label>
                    <Input {...register('email')} type="email" id="email" placeholder="user@mail.ru" />
                    {errors.email && (
                        <span className="text-red-600">{errors.email.message}</span>
                    )}
                </div>

                <div className="w-full grid gap-y-2" id="form-group-5">
                    <Label htmlFor="password">Пароль</Label>
                    <Input {...register('password')} type="password" id="password" placeholder="Введите пароль" />
                    {errors.password && (
                        <span className="text-red-600">{errors.password.message}</span>
                    )}
                </div>
                <div className="pt-5 w-full grid gap-y-4" id="form-group-4">
                    <button className="text-center cursor-pointer py-4 px-4 rounded-xs border transition border-gray-300 text-neutral-900 hover:border-neutral-900 hover:bg-neutral-900 hover:text-gray-300">{isSubmitting ? "Ожидайте" : "Вход"}</button>
                </div>
            </form>
            <div className="flex-1 flex items-center justify-center flex-col self-stretch bg-[#f53003]" id="form-bg">
                <h1 className="mb-5 text-3xl text-white font-bold">Нет аккаунта?</h1>
                <Link href="/register" className="text-center w-[150px] py-2 px-4 bg-[#21201c] rounded-xs text-amber-50">Регистрация</Link>
            </div>
        </div>
    );
}
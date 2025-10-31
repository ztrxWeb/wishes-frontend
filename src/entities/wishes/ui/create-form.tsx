"use client"
import React from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { useCreate } from "@/entities/wishes/hooks/useCreate";

interface Props {
    label?: string;
    className?: string;
}

export const CreateFormUi: React.FC<Props> = ({ label = "Форма создания", className }) => {
    const { register, handleSubmit, errors, isSubmitting, onSubmit } = useCreate();
    return (
        <div className="flex items-center justify-center ">
            <div className={`${className} w-[50%] bg-white shadow-xl p-5 sm:p-10 rounded-lg`}>
            <div className="text-center text-xl sm:text-2xl font-medium mb-5">{label}</div>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div className="w-full grid gap-y-2" id="form-group-1">
                    <Label>Название желания</Label>
                    <Input {...register('title')} type="text" placeholder="Название..." />
                    {errors.title && (
                        <span className="text-red-500">{errors.title.message}</span>
                    )}
                </div>
                <div className="w-full grid gap-y-2" id="form-group-2">
                    <Label>Описание желания</Label>
                    <Input {...register('description')} type="text" placeholder="Описание..." />
                    {errors.description && (
                        <span className="text-red-500">{errors.description.message}</span>
                    )}
                </div>
                <div className="w-full grid gap-y-2" id="form-group-2">
                    <Label>Ссылка на желание</Label>
                    <Input {...register('link')} type="text" placeholder="Ссылка..." />
                    {errors.link && (
                        <span className="text-red-500">{errors.link.message}</span>
                    )}
                </div>
                <div className="w-full grid gap-y-2">
                    <Label className="text-white">Приоритет</Label>
                    <select
                        {...register('priority')}
                        className="flex h-12 w-full bg-[#eee] px-3 py-2 text-sm text-neutral-900 outline-none"
                    >
                        <option value="">Выберите приоритет</option>
                        <option value="LOW">Низкий</option>
                        <option value="MEDIUM">Средний</option>
                        <option value="HIGH">Высокий</option>
                    </select>
                    {errors.priority && (
                        <span className="text-red-500">{errors.priority.message}</span>
                    )}
                </div>
                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="cursor-pointer text-center w-full py-3.5 px-4 bg-[#21201c] rounded-xs text-amber-50">{isSubmitting ? "Создание...." : "Создать"}</button>
            </form>
        </div>
        </div>

    );
};
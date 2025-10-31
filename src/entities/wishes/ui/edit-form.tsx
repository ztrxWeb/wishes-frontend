"use client"
import React from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { useEdit } from "@/entities/wishes/hooks/useEdit";
import { useDelete } from "@/entities/wishes/hooks/useDelete";

interface Props {
    id: string;
    label?: string;
    className?: string;
}

export const EditFormUi: React.FC<Props> = ({ id, label = "Редактирование желания", className }) => {
    const { register, handleSubmit, errors, onSubmit, isLoading, isSubmitting, error, wish } = useEdit(id);
    const { deleteWish, isDeleting } = useDelete();

    const handleDelete = async () => {
        if (wish) {
            try {
                await deleteWish(id, wish.title);
            } catch (error) {
                console.error('Delete error:', error);
            }
        }
    };

    if (isLoading) {
        return (
            <div className={`${className} p-5 sm:p-10 w-full rounded-lg`}>
                <div className="text-center text-xl sm:text-2xl font-medium text-white">Загрузка...</div>
            </div>
        );
    }

    return (
        <div className={`${className} flex items-center justify-center`}>

            {error && (
                <div className="mb-4 p-3 bg-red-500 text-white rounded-lg text-center">
                    {error}
                </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 p-5 sm:p-10 bg-white shadow-xl rounded-lg w-[50%]">
            <div className="text-center text-xl sm:text-2xl font-medium text-neutral-900">{label}</div>
                <div className="w-full grid gap-y-2">
                    <Label className="text-white">Статус</Label>
                    <div className="flex items-center space-x-4">
                        <label className="flex items-center space-x-2 cursor-pointer">
                            <input
                                type="radio"
                                value="false"
                                {...register('isCompleted')}
                            />
                            <span className="text-neutral-900">Активно</span>
                        </label>
                        <label className="flex items-center space-x-2 cursor-pointer">
                            <input
                                type="radio"
                                value="true"
                                {...register('isCompleted')}
                            />
                            <span className="text-neutral-900">Куплено</span>
                        </label>
                    </div>
                    {errors.isCompleted && (
                        <span className="text-red-500">{errors.isCompleted.message}</span>
                    )}
                </div>

                <div className="w-full grid gap-y-2">
                    <Label className="text-white">Название желания</Label>
                    <Input
                        {...register('title')}
                        type="text"
                        disabled={isSubmitting}
                    />
                    {errors.title && (
                        <span className="text-red-500">{errors.title.message}</span>
                    )}
                </div>

                <div className="w-full grid gap-y-2">
                    <Label className="text-white">Описание</Label>
                    <Input
                        {...register('description')}
                        type="text"
                        disabled={isSubmitting}
                    />
                    {errors.description && (
                        <span className="text-red-500">{errors.description.message}</span>
                    )}
                </div>

                <div className="w-full grid gap-y-2">
                    <Label className="text-white">Ссылка</Label>
                    <Input
                        {...register('link')}
                        type="text"
                        disabled={isSubmitting}
                    />
                    {errors.link && (
                        <span className="text-red-500">{errors.link.message}</span>
                    )}
                </div>

                <div className="w-full grid gap-y-2">
                    <Label className="text-white">Приоритет</Label>
                    <select
                        {...register('priority')}
                        className="flex h-12 w-full bg-[#eee] px-3 py-2 text-sm text-neutral-900 outline-none"
                        disabled={isSubmitting}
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

                <div className="flex flex-col gap-3">
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="cursor-pointer text-center w-full py-3.5 px-4 bg-[#21201c] rounded-xs text-amber-50"
                    >
                        {isSubmitting ? 'Сохранение...' : 'Сохранить изменения'}
                    </button>
                    <button
                        type="button"
                        onClick={handleDelete}
                        disabled={isDeleting}
                        className="cursor-pointer text-center w-full py-3.5 px-4 text-white bg-red-500 hover:bg-red-600 rounded-xs"
                    >
                        {isDeleting ? 'Удаление...' : 'Удалить'}
                    </button>
                </div>
            </form>
        </div>
    );
};
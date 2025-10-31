import React from "react";
import Link from "next/link";
import { APP_ROUTE } from "@/lib/routes/app.route";
import { Wish } from "@/entities/wishes";

interface Props {
    className?: string;
    data: Wish[];
}

export const TableUi: React.FC<Props> = ({ className, data }) => {
    if (data.length === 0) {
        return (
            <div className={`${className} flex justify-center items-center py-12`}>
                <p className="text-gray-500 dark:text-neutral-400 text-lg">Записи не найдены</p>
            </div>
        );
    }

    const getPriorityColor = (priority: string) => {
        switch (priority) {
            case "HIGH":
                return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200";
            case "MEDIUM":
                return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200";
            case "LOW":
                return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
            default:
                return "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200";
        }
    };

    const getStatusColor = (completed: boolean) => {
        return completed
            ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
            : "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200";
    };

    const getPriorityText = (priority: string) => {
        switch (priority) {
            case "HIGH":
                return "Высокий";
            case "MEDIUM":
                return "Средний";
            case "LOW":
                return "Низкий";
            default:
                return priority;
        }
    };

    const getStatusText = (completed: boolean) => {
        return completed ? "Куплено" : "Активно";
    };

    return (
        <div className={className}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {data.map((item) => (
                    <div
                        key={item.id}
                        className={`bg-white dark:bg-neutral-800 rounded-lg border border-gray-200 dark:border-neutral-700 p-4 ${item.completed ? "opacity-60" : "hover:shadow-md"
                            } transition-all duration-200`}
                    >
                        <div className="flex flex-col gap-2 justify-between items-start mb-3">
                            <h3 className={`text-base font-medium text-gray-900 dark:text-white flex-1 mr-2 ${item.completed ? "line-through" : ""}`}>
                                {item.title}
                            </h3>
                            <div className="flex gap-1 items-end">
                                <span
                                    className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${getPriorityColor(
                                        item.priority
                                    )}`}
                                >
                                    {getPriorityText(item.priority)}
                                </span>
                                <span
                                    className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${getStatusColor(
                                        item.completed
                                    )}`}
                                >
                                    {getStatusText(item.completed)}
                                </span>
                            </div>
                        </div>

                        {item.description && (
                            <p className={`text-sm text-gray-600 dark:text-neutral-300 mb-3 ${item.completed ? "line-through" : ""
                                }`}>
                                {item.description}
                            </p>
                        )}

                        {item.link && (
                            <div className="mb-3">
                                <a
                                    href={item.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={`text-sm truncate block ${item.completed ? "line-through" : ""
                                        }`}
                                >
                                    Перейти
                                </a>
                            </div>
                        )}

                        <div className="flex justify-between items-center pt-3 border-t border-gray-100 dark:border-neutral-600">
                            <Link
                                href={APP_ROUTE.wishes.show(String(item.id))}
                                className="text-sm text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 transition-colors"
                            >
                                Подробнее
                            </Link>

                            <Link
                                href={APP_ROUTE.wishes.edit(String(item.id))}
                                className="text-sm text-gray-600 hover:text-gray-800 dark:text-neutral-400 dark:hover:text-neutral-200 transition-colors"
                            >
                                Редактировать
                            </Link>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
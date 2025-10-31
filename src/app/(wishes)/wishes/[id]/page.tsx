import { getOne } from "@/services/wishes.service";
import { Container } from "@/components/ui/container";
import Link from "next/link";

interface Props {
    params: {
        id: string;
    }
}

const getPriorityColor = (priority: string) => {
    switch (priority) {
        case "HIGH":
            return "bg-red-500 text-white";
        case "MEDIUM":
            return "bg-yellow-500 text-gray-900";
        case "LOW":
            return "bg-green-500 text-white";
        default:
            return "bg-gray-500 text-white";
    }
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

const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ru-RU', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
};

export default async function SinglePage({ params }: Props) {
    const awaitedParams = await params;
    const wish = await getOne(String(awaitedParams.id));

    return (
        <Container>
            <div className="min-h-screen py-8 px-4">
                <div className="mb-6">
                    <Link
                        href="/wishes"
                        className="text-sm text-gray-600 hover:text-gray-800 dark:text-neutral-400 dark:hover:text-neutral-200 transition-colors"
                    >
                        Назад к списку желаний
                    </Link>
                </div>

                <div className="w-[50%] mx-auto">
                    <div className="rounded-lg shadow-xl overflow-hidden ">
                        <div className="p-6">
                            <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                                <div className="flex gap-1 items-end">
                                    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${getPriorityColor(wish.priority)}`}>
                                        {getPriorityText(wish.priority)}
                                    </span>
                                    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${wish.completed ? "bg-red-500 text-white" : "bg-green-500 text-white"}`}>
                                        {wish.completed ? "Выполнено" : "Активно"}
                                    </span>
                                </div>
                            </div>

                            <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900 leading-tight">
                                {wish.title}
                            </h1>
                        </div>

                        <div className="p-6 space-y-6">
                            {wish.description && (
                                <div>
                                    <h3 className="text-lg font-semibold text-neutral-900 mb-3 flex items-center gap-2">
                                        Описание
                                    </h3>
                                    <p className=" px-3.5 h-12 flex items-center bg-[#eee]">
                                        {wish.description}
                                    </p>
                                </div>
                            )}

                            {wish.link && (
                                <div>
                                    <h3 className="text-lg font-semibold text-neutral-900 mb-3 flex items-center gap-2">
                                        Ссылка на товар
                                    </h3>
                                    <a
                                        href={wish.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="px-3.5 h-12 flex items-center bg-[#eee]"
                                    >
                                    {wish.link}
                                    </a>
                                </div>
                            )}

                        </div>

                        <div className="p-6">
                            <div className="flex flex-wrap gap-3">
                                <Link
                                    href={`/wishes/edit/${wish.id}`}
                                    className="flex-1 min-w-[120px]"
                                >
                                    <button className="cursor-pointer text-center w-full py-3.5 px-4 bg-[#21201c] rounded-xs text-amber-50">
                                        Редактировать
                                    </button>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Container>
    );
}
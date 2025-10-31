import { getAll } from "@/services/wishes.service";
import Link from "next/link";
import { APP_ROUTE } from "@/lib/routes/app.route";
import { Container } from "@/components/ui/container";
import { Table } from "@/entities/wishes";

export default async function WishesPage() {
    const wishes = await getAll();
    return (
        <div className="my-20">
            <Container className="space-y-4">
                <Table data={wishes} />
                <div className="flex justify-center">
                    <Link className="text-center w-[150px] py-2 px-4 rounded-xs border border-gray-300 text-neutral-900 hover:border-neutral-900 hover:bg-neutral-900 hover:text-gray-300" href={APP_ROUTE.wishes.create()}>Создать</Link>
                </div>
            </Container>
        </div>
    );
}
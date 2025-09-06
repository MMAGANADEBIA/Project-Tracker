import Link from 'next/link';

export default function TicketPage() { 
    return (
        <div>
            <div className="flex flex-row">
                <Link
                className="px-4 py-2 bg-blue-500 rounded-full text-white"
                href={'/projects/new-project'}
                >
                    New Project
                </Link>
            </div>
            <div className="flex flex-row mt-8">
                <table className="table-auto border-collapse border border-gray-300 w-full rounded-full">
                    <thead className="bg-gray-800 text-white">
                        <tr>
                            <th>Project Name</th>
                            <th>Pending Tasks</th>
                            <th>In Progress Tasks</th>
                            <th>Completed Tasks</th>
                            <th>Total Tasks</th>
                            <th>Edit Project</th>
                        </tr>
                    </thead>
                    <tbody className="bg-gray-100 text-gray-900 text-center">
                        <tr>
                            <td>Nombre proyect</td>
                            <td>10</td>
                            <td>1</td>
                            <td>2</td>
                            <td>13</td>
                            <td>icon</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    );
}
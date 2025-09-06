import Link from 'next/link';

export default function NavBar() {
  return (
    <div className='flex flex-col gap-4'>
      <Link 
        href={'/'}
        className="text-white hover:bg-gray-500 px-10 py-2 rounded-full text-center"
      >
        Home
      </Link>
      <Link 
        href={'/projects'}
        className="text-white hover:bg-gray-500 px-10 py-2 rounded-full text-center"
      >
        Projects
      </Link>
      <Link 
        href={'/ticket'}
        className="text-white hover:bg-gray-500 px-10 py-2 rounded-full text-center"
      >
        Tickets
      </Link>
      <Link 
        href={'/ticket/new-ticket'}
        className="text-white hover:bg-gray-500 px-10 py-2 rounded-full text-center"
      >
        New Ticket
      </Link>
    </div>
  );
}
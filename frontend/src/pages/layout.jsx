import { Link, Outlet } from "react-router-dom";

function Layout() 
{            
 return (
<div className="min-h-screen bg-gray-100">

<nav className="flex items-center justify-between bg-blue-950 px-6 py-4 text-white shadow-lg">

<h1 className="text-2xl font-bold">KhataSmart <h1 className="text-blue-400">AI</h1></h1>
<div className="flex items-center gap-6">
<Link to="/dashboard" className="hover:text-blue-300">Dashboard</Link>
<Link to="/customers" className="hover:text-blue-300">Customers</Link>
<Link to="/credit" className="hover:text-blue-300">Credit Ledger</Link>
<Link to="/remainders" className="hover:text-blue-300">Reminders</Link>
<Link to="/finance" className="hover:text-blue-300">Reports</Link>
<Link to="/rag" className="hover:text-blue-300">RAG Assistant</Link>
<Link to="/settings" className="hover:text-blue-300">Settings</Link>
<Link to="/login" className="rounded-md bg-red-500 px-4 py-2 hover:bg-red-600">Logout</Link>

    </div>
</nav>
<Outlet />


        </div>
    );
}

export default Layout;
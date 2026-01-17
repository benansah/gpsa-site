export default function Adminav() {
  return (
    <nav className="bg-white shadow p-4 mb-6">
      <ul className="flex space-x-4">
        <li>
          <a href="/admin/dashboard" className="text-gray-700 hover:text-gray-900">
            Dashboard
          </a>
        </li>
        <li>
          <a href="/admin/users" className="text-gray-700 hover:text-gray-900">
            Users
          </a>
        </li>
        <li>
          <a href="/admin/settings" className="text-gray-700 hover:text-gray-900">
            Settings
          </a>
        </li>
      </ul>
    </nav>
  );
} 
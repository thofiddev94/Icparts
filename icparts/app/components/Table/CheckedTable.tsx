"use client";
import { useLayoutEffect, useRef, useState } from "react";

const people = [
  {
    name: "Lindsay Walton",
    title: "Front-end Developer",
    email: "lindsay.walton@example.com",
    role: "Member",
  },
  // More people...
];

function classNames(...classes: string[]) {
  return classes.filter(Boolean).join(" ");
}

const CheckedTable = () => {
  const checkbox = useRef<HTMLInputElement | null>(null);
  const [checked, setChecked] = useState(false);
  const [indeterminate, setIndeterminate] = useState(false);
  const [selectedPeople, setSelectedPeople] = useState<string[]>([]);

  useLayoutEffect(() => {
    if (!checkbox.current) return;
    const isIndeterminate = selectedPeople.length > 0 && selectedPeople.length < people.length;
    setChecked(selectedPeople.length === people.length);
    setIndeterminate(isIndeterminate);
    checkbox.current.indeterminate = isIndeterminate;
  }, [selectedPeople, people.length]);

  function toggleAll() {
    setSelectedPeople(checked || indeterminate ? [] : people.map((p) => p.email));
    setChecked(!checked && !indeterminate);
    setIndeterminate(false);
  }

  function togglePerson(email: string) {
    setSelectedPeople((prevSelected) =>
      prevSelected.includes(email)
        ? prevSelected.filter((p) => p !== email)
        : [...prevSelected, email]
    );
  }

  function bulkDelete() {
    alert(`Deleting: ${selectedPeople.join(", ")}`);
    setSelectedPeople([]);
  }

  function bulkEdit() {
    alert(`Editing: ${selectedPeople.join(", ")}`);
  }

  return (
    <div className="flex flex-col p-4 gap-1 mt-4 border-amber-50 rounded-xl bg-slate-400">
      <div className="sm:flex sm:items-center p-2">
        <div className="sm:flex-auto">
          <h1 className="text-xl font-poppins font-bold text-gray-900">Users</h1>
          <p className="mt-2 text-sm font-inter text-gray-700">
            A list of all the users in your account including their name, title,
            email and role.
          </p>
        </div>
        <div className="mt-4 sm:mt-0 sm:ml-16 sm:flex-none">
          <button
            type="button"
            className="font-inter inline-flex items-center justify-center rounded-md border border-transparent bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 sm:w-auto"
          >
            Add user
          </button>
        </div>
      </div>

      <div className="mt-5 flex flex-col">
        <div className="-my-2 -mx-4 overflow-x-auto sm:-mx-6 lg:-mx-8">
          <div className="inline-block min-w-full py-2 align-middle md:px-6 lg:px-8">
            <div className="relative overflow-hidden shadow ring-1 ring-black ring-opacity-5 md:rounded-lg">
              {selectedPeople.length > 0 && (
                <div className="absolute top-0 left-12 flex h-12 items-center space-x-3 bg-gray-50 sm:left-16">
                  <button
                    type="button"
                    className="font-inter inline-flex items-center rounded border border-gray-300 bg-white px-2.5 py-1.5 text-xs font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-30"
                  >
                    Bulk edit
                  </button>
                  <button
                    type="button"
                    className="font-inter inline-flex items-center rounded border border-gray-300 bg-white px-2.5 py-1.5 text-xs font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-30"
                  >
                    Delete all
                  </button>
                </div>
              )}

<table className="min-w-full table-fixed divide-y divide-gray-300 font-inter overflow-hidden">
  <thead className="bg-gray-50">
    <tr>
      <th scope="col" className="relative w-12 px-6 sm:w-16 sm:px-8">
        <input
          type="checkbox"
          className="absolute left-4 top-1/2 -mt-2 h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 sm:left-6"
          ref={checkbox}
          checked={checked}
          onChange={toggleAll}
        />
      </th>
      <th scope="col" className="min-w-[12rem] py-3.5 pr-3 text-left text-sm font-poppins font-bold text-gray-900">
        Name
      </th>
      <th scope="col" className="px-3 py-3.5 text-left text-sm font-poppins font-bold text-gray-900">
        Title
      </th>
      <th scope="col" className="px-3 py-3.5 text-left text-sm font-poppins font-bold text-gray-900">
        Email
      </th>
      <th scope="col" className="px-3 py-3.5 text-left text-sm font-poppins font-bold text-gray-900">
        Role
      </th>
      <th scope="col" className="relative py-3.5 pl-3 pr-4 sm:pr-6">
        <span className="sr-only">Edit</span>
      </th>
    </tr>
  </thead>
  <tbody className="divide-y divide-gray-200 bg-white rounded-b-lg">
    {people.map((person) => (
      <tr
        key={person.email}
        className={selectedPeople.includes(person.email) ? "bg-gray-50" : undefined}
      >
        <td className="relative w-12 px-6 sm:w-16 sm:px-8">
          {selectedPeople.includes(person.email) && (
            <div className="absolute inset-y-0 left-0 w-0.5 bg-indigo-600" />
          )}
          <input
            type="checkbox"
            className="h-4 w-4 rounded text-indigo-600 focus:ring-indigo-500"
            checked={selectedPeople.includes(person.email)}
            onChange={() => togglePerson(person.email)}
          />
        </td>
        <td className={classNames(
          "py-4 pr-3 text-sm font-inter font-medium",
          selectedPeople.includes(person.email) ? "text-indigo-600" : "text-gray-900"
        )}>
          {person.name}
        </td>
        <td className="px-3 py-4 text-sm font-inter text-gray-500">
          {person.title}
        </td>
        <td className="px-3 py-4 text-sm font-inter text-gray-500">
          {person.email}
        </td>
        <td className="px-3 py-4 text-sm font-inter text-gray-500">
          {person.role}
        </td>
        <td className="py-4 pl-3 pr-4 text-right text-sm font-inter font-medium sm:pr-6">
          <a
            href="#"
            className="text-indigo-600 hover:text-indigo-900"
          >
            Edit<span className="sr-only">, {person.name}</span>
          </a>
        </td>
      </tr>
    ))}
  </tbody>
</table>



            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckedTable;

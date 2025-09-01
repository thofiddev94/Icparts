"use client";

import { Listbox, ListboxButton, ListboxOption, ListboxOptions } from '@headlessui/react'
import { CheckIcon, ChevronDownIcon } from '@heroicons/react/20/solid'
import clsx from 'clsx'
import { useState } from 'react'




const AddProductCategory = () => {
  const people = [
    { id: 1, name: 'Sarees' },
    { id: 2, name: 'Kurta' },
    { id: 3, name: 'Chudidhar' },
    { id: 4, name: 'Night Wear' },
    { id: 5, name: '' },
  ]
  const selectCategories = ["Add Product", "Add Category", "Sub Category", "Preview","Completed"];
  const [selected, setSelected] = useState(people[1])
  const [query, setQuery] = useState('')

  const filteredPeople =
    query === ''
      ? people
      : people.filter((person) => {
          return person.name.toLowerCase().includes(query.toLowerCase())
        })

    return (
        <div className=" grid grid-cols-6 gap-3">
        <div className="sm:col-span-3 border-gray-300 rounded-t-xl p-4 mt-10 grid grid-cols-6 gap-4 bg-pink-300">
          <div className="sm:col-span-6">
            <h2 className="text-2xl/7 font-bold text-gray-900 sm:truncate sm:text-3xl sm:tracking-tight">
              Product Information
            </h2>
          </div>
          <div className="sm:col-span-6 border-t border-gray-300 my-4"></div>

          <div className="sm:col-span-6">
            <label
              htmlFor="first-name"
              className="block text-sm font-semibold leading-6 text-gray-900"
            >
              Product Name
            </label>
      

            <div className="sm:col-span-6 h-screen w-52 pt-20">
      <Listbox value={selected} onChange={setSelected}>
        <ListboxButton
          className={clsx(
            'relative block w-full rounded-lg bg-white/5 py-1.5 pr-8 pl-3 text-left text-sm/6 text-white',
            'focus:outline-none data-[focus]:outline-2 data-[focus]:-outline-offset-2 data-[focus]:outline-white/25'
          )}
        >
          {selected.name}
          <ChevronDownIcon
            className="group pointer-events-none absolute top-2.5 right-2.5 size-4 fill-white/60"
            aria-hidden="true"
          />
        </ListboxButton>
        <ListboxOptions
          anchor="bottom"
          transition
          className={clsx(
            'w-[var(--button-width)] rounded-xl border border-white/5 bg-white/5 p-1 [--anchor-gap:var(--spacing-1)] focus:outline-none',
            'transition duration-100 ease-in data-[leave]:data-[closed]:opacity-0'
          )}
        >
          {people.map((person) => (
            <ListboxOption
              key={person.name}
              value={person}
              className="group flex cursor-default items-center gap-2 rounded-lg py-1.5 px-3 select-none data-[focus]:bg-white/10"
            >
              <CheckIcon className="invisible size-4 fill-white group-data-[selected]:visible" />
              <div className="text-sm/6 text-white">{person.name}</div>
            </ListboxOption>
          ))}
        </ListboxOptions>
      </Listbox>
    </div>
            </div>
            </div>
            </div>
    );
}

export default AddProductCategory;
// import React, { useRef, useState, useTransition } from 'react';
import React, { memo, useMemo, useState, useTransition } from 'react';
import items from '../assets/dataset1';

const FilteredList = memo(({ filteredValue }) => {
    return (
        <div>
            {filteredValue.map((item) => (
                <div key={item.id}>
                    {item.id} - {item.value}
                </div>
            ))}
        </div>
    );
});

const Large_Searchable_List = () => {
    const [inputValue, setInputValue] = useState("");
    const [searchQuery, setSearchQuery] = useState("");
    const [isPending, startTransition] = useTransition();

    const filteredValue = useMemo(() => {
        return items.filter((item) =>
            item.value.toLowerCase().startsWith(searchQuery.toLowerCase())
        );
    }, [searchQuery]);

    return (
        <>

            <input type='text' value={inputValue} onChange={(event) => {
                const value = event.target.value;
                setInputValue(value);

                startTransition(() => {
                    setSearchQuery(value);
                });
            }}></input>
            <div>
            </div>
            {isPending ? "Loading" : <FilteredList filteredValue={filteredValue} />}
        </>
    )
}

export default Large_Searchable_List
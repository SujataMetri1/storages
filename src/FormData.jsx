import React, { useEffect, useState } from 'react';

function FormData() {

    const [form, setForm] = useState(() => {
        const data = localStorage.getItem("formdata");
        return data ? JSON.parse(data) : {
            name: '',
            email: '',
            password: ''
        };
    });

    useEffect(() => {
        localStorage.setItem("formdata", JSON.stringify(form));
    }, [form]);

    return (
        <div>
            <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
            />

            <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
            />

            <input
                type="text"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
        </div>
    );
}

export default FormData;
import { useState } from 'react'

export default function ContactForm() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: ""
    });
    function handleChange(e) {
        const {name, value} = e.target;
        setFormData(prev => ({...prev, [name]: value}));
    }
    function handleSubmit(e) {
        e.preventDefault();
        console.log(formData);
        setFormData({
            name: "",
            email: "",
            message: ""
        });
    }
    return (
        <form onSubmit={handleSubmit} className="max-w-md mx-auto space-y-4">
            <div>
                <label className="block text-sm font-medium text-slate-900 mb-2">
                    Ваше имя
                </label>
                <input 
                type='text' name='name' value={formData.name} onChange={handleChange} placeholder='Введите ваше имя, например: Патрик'
                className='block w-full rounded-md bg-white px-3 py-2 text-slate-900 outline-1 -outline-offset-1
                dark:outline-yellow-300
                outline-red-500 placeholder:text-slate-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600'
                />

                <label className="block text-sm font-medium text-slate-900 mb-2">
                    Ваш адрес
                </label>
                <input 
                type='text' name='email' value={formData.email} onChange={handleChange} placeholder='Введите ваш адрес, например: Ананас'
                className='block w-full rounded-md bg-white px-3 py-2 text-slate-900 outline-1 -outline-offset-1
                dark:outline-yellow-300
                outline-red-500 placeholder:text-slate-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600'
                />

                <label className="block text-sm font-medium text-slate-900 mb-2">
                    Заказ
                </label>
                <input 
                type='text' name='message' value={formData.message} onChange={handleChange} placeholder='Сделайте заказ, например: крабсбургер, газява'
                className='block w-full h-45 rounded-md bg-white px-3 py-2 text-slate-900 outline-1 -outline-offset-1 
                dark:outline-yellow-300
                outline-red-500 placeholder:text-slate-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600'
                />

                <button
                type="submit"
                className='block w-full rounded-md bg-red-800 px-3 py-2 text-white font-medium dark:bg-yellow-300 dark:hover:bg-amber-500 hover:bg-red-500 focus:outline-2 focus: outline-offset-2 active:scale-95 focus:outline-pink-400 transition-colors active:bg-amber-200'
                >Send</button>
            </div>
        </form>
    );
}
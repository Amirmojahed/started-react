import {useState} from 'react'
import {loadTheme, toggleTheme} from '../utils/themeLoader'
import DefaultLayout from "../layouts/DefaultLayout.tsx";

function Home() {
    const [theme, setTheme] = useState(loadTheme())

    const handleToggle = () => {
        const newTheme = toggleTheme()
        setTheme(newTheme)
    }

    return (
        <DefaultLayout>
            <div
                className="min-h-screen flex flex-col items-center justify-center dark:text-red-500  transition-colors duration-500">
                <h1 className="text-3xl font-bold mb-6">
                    حالت فعلی: {theme === 'dark' ? 'تاریک 🌙' : 'روشن ☀️'}
                </h1>
                <button
                    onClick={handleToggle}
                    className="px-5 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors"
                >
                    تغییر دستی تم
                </button>
            </div>
        </DefaultLayout>
    )

}

export default Home

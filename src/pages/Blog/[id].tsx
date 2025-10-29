import DefaultLayout from "../../layouts/DefaultLayout.tsx";
import {useParams} from 'react-router-dom';

function BlogInternal() {
    const {id} = useParams();

    return (
        <DefaultLayout>
            <div className="min-h-screen flex flex-col items-center justify-center text-red-300">
                <h1 className="text-2xl font-bold mb-4">صفحه بلاگ داخلی</h1>
                <p>شناسه بلاگ: {id}</p>
            </div>
        </DefaultLayout>
    );
}

export default BlogInternal;

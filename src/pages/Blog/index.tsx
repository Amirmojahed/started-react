import './Blog.scss'
import DefaultLayout from "../../layouts/DefaultLayout.tsx";
import MyButton from '../../components/ui/MButton/MButton.tsx';

function Blog() {
    const handleClick = () => {
        alert('hamid azami  shirini bede, ');
    };
    return (
        <DefaultLayout>
            <div className='text-white text-3xl'>Blog</div>
            <div className='text-primary text-3xl'>Bloggggggggggg</div>
            <MyButton text="Click" onClick={handleClick} color="primary" variant="outlined"/>

        </DefaultLayout>
    )

}

export default Blog

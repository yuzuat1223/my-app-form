import { useFormik } from 'formik';

export default function SimpleForm(){
    return(
        <form>
            <label htmlFor='name'>Your name</label>
            <input type='text' id='name' />
            <br />
            <label htmlFor='name'>Your E-mail</label>
            <input type='email' id='email' />
            <button type='submit'>Submit</button>
        </form>
    );
};
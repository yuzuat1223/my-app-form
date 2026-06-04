import { useFormik } from 'formik';
import * as Yup from 'yup'; // 1. 引入 Yup
import { VscAccount } from "react-icons/vsc";
import { MdEmail } from "react-icons/md";
import './App.css';

export default function FormikForm() {
    
    // 2. 定義 Yup 驗證規則
    const validationSchema = Yup.object({
        name: Yup.string()
            .required("姓名不可以空白")
            .max(15, "姓名不能超過 15 個字元"), 
        email: Yup.string()
            .required("電子郵件不可以空白")
            .email("電子郵件格式不正確") 
            });

    const formik = useFormik({
        initialValues: {
            name: "",
            email: ""
        },
        // 3. 將原本的 validate 替換為 validationSchema
        validationSchema: validationSchema, 
        onSubmit: (values) => {
            console.log("表單成功送出！資料如下：", values);
            alert(`送出成功！\n姓名: ${values.name}\nEmail: ${values.email}`);
        },
    });

    return (
        <form onSubmit={formik.handleSubmit} className="formik-form">
            
            {/* 姓名欄位 */}
            <div className="form-group">
                <div className="label-wrapper">
                    <VscAccount />
                    <label htmlFor='name'>Your Name</label>
                </div>
                <input 
                    type='text' 
                    id='name' 
                    name='name' 
                    onChange={formik.handleChange} 
                    onBlur={formik.handleBlur}
                    value={formik.values.name || ""} 
                    className={`form-input ${formik.touched.name && formik.errors.name ? 'error-border' : ''}`}
                />
                {formik.touched.name && formik.errors.name ? (
                    <div className="error-message">{formik.errors.name}</div>
                ) : null}
            </div>
            
            {/* Email 欄位 */}
            <div className="form-group">
                <div className="label-wrapper">
                    <div className="icon-align"><MdEmail /></div>
                    <label htmlFor='email'>Your E-mail</label>
                </div>
                <input 
                    type='email' 
                    id='email' 
                    name='email' 
                    onChange={formik.handleChange} 
                    onBlur={formik.handleBlur}
                    value={formik.values.email || ""} 
                    className={`form-input ${formik.touched.email && formik.errors.email ? 'error-border' : ''}`}
                />
                {formik.touched.email && formik.errors.email ? (
                    <div className="error-message">{formik.errors.email}</div>
                ) : null}
            </div>
            
            <button type='submit' className="submit-btn">Submit</button>
        </form>
    );
}
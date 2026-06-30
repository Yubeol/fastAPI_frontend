import { useState } from "react";

import useEmployees from "./hooks/useEmployees";
import useTodos from "./hooks/useTodos";
import useProducts from "./hooks/useProducts";
import useUsers from "./hooks/useUsers";
import useSales from "./hooks/useSales";

function App() {
    const [tab, setTab] = useState("employee");

    const {
        employees,
        create,
        update,
        remove
    } = useEmployees();
    const [selected, setSelected] = useState(null);
    const [form, setForm] = useState({
        name: "",
        age: "",
        job: "",
        language: "",
        pay: ""
    });

    const {
        todos,
        create: createTodo,
        update: updateTodo,
        toggle: toggleTodo,
        remove: removeTodo
    } = useTodos();
    const [todoSelected, setTodoSelected] = useState(null);
    const [todoSubject, setTodoSubject] = useState("");

    const {
        products,
        create: createProduct,
        update: updateProduct,
        remove: removeProduct
    } = useProducts();
    const [productSelected, setProductSelected] = useState(null);
    const [productForm, setProductForm] = useState({
        product_name: "",
        color: "",
        cost_price: "",
        sale_price: "",
        category_code: ""
    })

    const {
        users,
        create: createUser,
        update: updateUser,
        remove: removeUser
    } = useUsers();
    const [userSelected, setUserSelected] = useState(null);
    const [userForm, setUserForm] = useState({
        username: "",
        age: "",
        email: "",
        city: ""
    });
    const {
        sales,
        create: createSale,
        update: updateSale,
        remove: removeSale
    } = useSales();
    const [saleSelected, setSaleSelected] = useState(null);
    const [saleForm, setSaleForm] = useState({
        date: "",
        product_code: "",
        customer_code: "",
        promotion_code: "",
        channel_code: "",
        quantity: ""
    });

    const change = e => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const register = () => {
        create.mutate({
            ...form,
            age: Number(form.age),
            pay: Number(form.pay)
        });
        clear();
    };

    const modify = () => {
        update.mutate({
            id: selected,
            employee: {
                ...form,
                age: Number(form.age),
                pay: Number(form.pay)
            }
        });
        clear();
    };

    const clear = () => {
        setSelected(null);
        setForm({
            name: "",
            age: "",
            job: "",
            language: "",
            pay: ""
        });
    };

    const registerTodo = () => {
        if (!todoSubject.trim()) return;
        createTodo.mutate({
            subject: todoSubject,
            checked: false
        });
        setTodoSubject("");
    };

    const modifyTodo = () => {
        updateTodo.mutate({
            id: todoSelected,
            todo: {
                subject: todoSubject,
                checked: false
            }
        });
        clearTodo();
    };

    const clearTodo = () => {
        setTodoSelected(null);
        setTodoSubject("");
    };

    const changeProduct = e => {
        setProductForm({
            ...productForm,
            [e.target.name]: e.target.value
        });
    };

    const registerProduct = () => {
        createProduct.mutate({
            ...productForm,
            cost_price: Number(productForm.cost_price),
            sale_price: Number(productForm.sale_price)
        });
        clearProduct();
    };

    const modifyProduct = () => {
        updateProduct.mutate({
            id: productSelected,
            product: {
                ...productForm,
                cost_price: Number(productForm.cost_price),
                sale_price: Number(productForm.sale_price)
            }
        });
        clearProduct();
    };

    const clearProduct = () => {
        setProductSelected(null);
        setProductForm({
            product_name: "",
            color: "",
            cost_price: "",
            sale_price: "",
            category_code: ""
        });
    };

    const changeUser = e => {
        setUserForm({
            ...userForm,
            [e.target.name]: e.target.value
        });
    };

    const registerUser = () => {
        createUser.mutate({
            ...userForm,
            age: Number(userForm.age),
            password: "test1234"
        });
        clearUser();
    };

    const modifyUser = () => {
        updateUser.mutate({
            id: userSelected,
            user: {
                ...userForm,
                age: Number(userForm.age),
                password: "test1234"
            }
        });
        clearUser();
    };

    const clearUser = () => {
        setUserSelected(null);
        setUserForm({
            username: "",
            age: "",
            email: "",
            city: ""
        });
    };

    const changeSale = e => {
        setSaleForm({
            ...saleForm,
            [e.target.name]: e.target.value
        });
    };

    const registerSale = () => {
        createSale.mutate({
            ...saleForm,
            product_code: Number(saleForm.product_code),
            customer_code: Number(saleForm.customer_code),
            promotion_code: Number(saleForm.promotion_code),
            channel_code: Number(saleForm.channel_code),
            quantity: Number(saleForm.quantity)
        });
        clearSale();
    };

    const modifySale = () => {
        updateSale.mutate({
            id: saleSelected,
            sale: {
                ...saleForm,
                product_code: Number(saleForm.product_code),
                customer_code: Number(saleForm.customer_code),
                promotion_code: Number(saleForm.promotion_code),
                channel_code: Number(saleForm.channel_code),
                quantity: Number(saleForm.quantity)
            }
        });
        clearSale();
    };

    const clearSale = () => {
        setSaleSelected(null);
        setSaleForm({
            date: "",
            product_code: "",
            customer_code: "",
            promotion_code: "",
            channel_code: "",
            quantity: ""
        });
    };

    if (employees.isLoading)
        return <h2>Loading...</h2>;

    const tabButtonStyle = (key) => ({
        padding: "8px 16px",
        marginRight: 8,
        fontWeight: tab === key ? "bold" : "normal",
        backgroundColor: tab === key ? "#333" : "#eee",
        color: tab === key ? "#fff" : "#000",
        border: "none",
        borderRadius: 4,
        cursor: tab === key ? "default" : "pointer"
    });

    return (
        <div
            style={{
                width: 900,
                margin: "30px auto"
            }}
        >
            <div style={{ marginBottom: 30 }}>
                <button
                    style={tabButtonStyle("employee")}
                    disabled={tab === "employee"}
                    onClick={() => setTab("employee")}
                >
                    Employee
                </button>
                <button
                    style={tabButtonStyle("todo")}
                    disabled={tab === "todo"}
                    onClick={() => setTab("todo")}
                >
                    Todo
                </button>
                <button
                    style={tabButtonStyle("product")}
                    disabled={tab === "product"}
                    onClick={() => setTab("product")}
                >
                    Product
                </button>
                <button
                    style={tabButtonStyle("user")}
                    disabled={tab === "user"}
                    onClick={() => setTab("user")}
                >
                    User
                </button>
                <button
                    style={tabButtonStyle("sale")}
                    disabled={tab === "sale"}
                    onClick={() => setTab("sale")}
                >
                    Sale
                </button>
            </div>

            {tab === "employee" && (
                <>
                    <h1>Employee CRUD</h1>
                    <input
                        name="name"
                        placeholder="이름"
                        value={form.name}
                        onChange={change}
                    />
                    <input
                        name="age"
                        placeholder="나이"
                        value={form.age}
                        onChange={change}
                    />
                    <input
                        name="job"
                        placeholder="직업"
                        value={form.job}
                        onChange={change}
                    />
                    <input
                        name="language"
                        placeholder="언어"
                        value={form.language}
                        onChange={change}
                    />
                    <input
                        name="pay"
                        placeholder="급여"
                        value={form.pay}
                        onChange={change}
                    />
                    <br /><br />
                    <button onClick={register}>
                        등록
                    </button>
                    <button
                        disabled={!selected}
                        onClick={modify}
                    >
                        수정
                    </button>
                    <hr />
                    <table
                        border="1"
                        cellPadding="10"
                        width="100%"
                    >
                        <thead>
                        <tr>
                            <th>ID</th>
                            <th>이름</th>
                            <th>나이</th>
                            <th>직업</th>
                            <th>언어</th>
                            <th>급여</th>
                            <th>관리</th>
                        </tr>
                        </thead>
                        <tbody>
                        {
                            employees.data?.map(emp => (
                                <tr key={emp.id}>
                                    <td>{emp.id}</td>
                                    <td>{emp.name}</td>
                                    <td>{emp.age}</td>
                                    <td>{emp.job}</td>
                                    <td>{emp.language}</td>
                                    <td>{emp.pay}</td>
                                    <td>
                                        <button
                                            onClick={() => {
                                                setSelected(emp.id);
                                                setForm({
                                                    name: emp.name,
                                                    age: emp.age,
                                                    job: emp.job,
                                                    language: emp.language,
                                                    pay: emp.pay
                                                });
                                            }}
                                        >
                                            선택
                                        </button>
                                        <button
                                            onClick={() =>
                                                remove.mutate(emp.id)
                                            }
                                        >
                                            삭제
                                        </button>
                                    </td>
                                </tr>
                            ))
                        }
                        </tbody>
                    </table>
                </>
            )}

            {tab === "todo" && (
                <>
                    <h1>Todo CRUD</h1>
                    <input
                        placeholder="할 일"
                        value={todoSubject}
                        onChange={e => setTodoSubject(e.target.value)}
                    />
                    <br /><br />
                    <button onClick={registerTodo}>
                        등록
                    </button>
                    <button
                        disabled={!todoSelected}
                        onClick={modifyTodo}
                    >
                        수정
                    </button>
                    <hr />
                    <table
                        border="1"
                        cellPadding="10"
                        width="100%"
                    >
                        <thead>
                        <tr>
                            <th>ID</th>
                            <th>완료</th>
                            <th>할 일</th>
                            <th>관리</th>
                        </tr>
                        </thead>
                        <tbody>
                        {
                            todos.data?.map(todo => (
                                <tr key={todo.id}>
                                    <td>{todo.id}</td>
                                    <td>
                                        <input
                                            type="checkbox"
                                            checked={todo.checked}
                                            onChange={() =>
                                                toggleTodo.mutate(todo.id)
                                            }
                                        />
                                    </td>
                                    <td style={{
                                        textDecoration: todo.checked
                                            ? "line-through"
                                            : "none"
                                    }}>
                                        {todo.subject}
                                    </td>
                                    <td>
                                        <button
                                            onClick={() => {
                                                setTodoSelected(todo.id);
                                                setTodoSubject(todo.subject);
                                            }}
                                        >
                                            선택
                                        </button>
                                        <button
                                            onClick={() =>
                                                removeTodo.mutate(todo.id)
                                            }
                                        >
                                            삭제
                                        </button>
                                    </td>
                                </tr>
                            ))
                        }
                        </tbody>
                    </table>
                </>
            )}

            {tab === "product" && (
                <>
                    <h1>Product CRUD</h1>
                    <input
                        name="product_name"
                        placeholder="제품명"
                        value={productForm.product_name}
                        onChange={changeProduct}
                    />
                    <input
                        name="color"
                        placeholder="색상"
                        value={productForm.color}
                        onChange={changeProduct}
                    />
                    <input
                        name="cost_price"
                        placeholder="원가"
                        value={productForm.cost_price}
                        onChange={changeProduct}
                    />
                    <input
                        name="sale_price"
                        placeholder="판매가"
                        value={productForm.sale_price}
                        onChange={changeProduct}
                    />
                    <input
                        name="category_code"
                        placeholder="카테고리 코드"
                        value={productForm.category_code}
                        onChange={changeProduct}
                    />
                    <br /><br />
                    <button onClick={registerProduct}>
                        등록
                    </button>
                    <button
                        disabled={!productSelected}
                        onClick={modifyProduct}
                    >
                        수정
                    </button>
                    <hr />
                    <table
                        border="1"
                        cellPadding="10"
                        width="100%"
                    >
                        <thead>
                        <tr>
                            <th>ID</th>
                            <th>제품명</th>
                            <th>색상</th>
                            <th>원가</th>
                            <th>판매가</th>
                            <th>카테고리</th>
                            <th>관리</th>
                        </tr>
                        </thead>
                        <tbody>
                        {
                            products.data?.map(prod => (
                                <tr key={prod.id}>
                                    <td>{prod.id}</td>
                                    <td>{prod.product_name}</td>
                                    <td>{prod.color}</td>
                                    <td>{prod.cost_price}</td>
                                    <td>{prod.sale_price}</td>
                                    <td>{prod.category_code}</td>
                                    <td>
                                        <button
                                            onClick={() => {
                                                setProductSelected(prod.id);
                                                setProductForm({
                                                    product_name: prod.product_name,
                                                    color: prod.color,
                                                    cost_price: prod.cost_price,
                                                    sale_price: prod.sale_price,
                                                    category_code: prod.category_code
                                                });
                                            }}
                                        >
                                            선택
                                        </button>
                                        <button
                                            onClick={() =>
                                                removeProduct.mutate(prod.id)
                                            }
                                        >
                                            삭제
                                        </button>
                                    </td>
                                </tr>
                            ))
                        }
                        </tbody>
                    </table>
                </>
            )}

            {tab === "user" && (
                <>
                    <h1>User CRUD</h1>
                    <input
                        name="username"
                        placeholder="이름"
                        value={userForm.username}
                        onChange={changeUser}
                    />
                    <input
                        name="age"
                        placeholder="나이"
                        value={userForm.age}
                        onChange={changeUser}
                    />
                    <input
                        name="email"
                        placeholder="이메일"
                        value={userForm.email}
                        onChange={changeUser}
                    />
                    <input
                        name="city"
                        placeholder="도시"
                        value={userForm.city}
                        onChange={changeUser}
                    />
                    <br /><br />
                    <button onClick={registerUser}>
                        등록
                    </button>
                    <button
                        disabled={!userSelected}
                        onClick={modifyUser}
                    >
                        수정
                    </button>
                    <hr />
                    <table border="1" cellPadding="10" width="100%">
                        <thead>
                        <tr>
                            <th>ID</th>
                            <th>이름</th>
                            <th>나이</th>
                            <th>이메일</th>
                            <th>도시</th>
                            <th>관리</th>
                        </tr>
                        </thead>
                        <tbody>
                        {
                            users.data?.map(user => (
                                <tr key={user.id}>
                                    <td>{user.id}</td>
                                    <td>{user.username}</td>
                                    <td>{user.age}</td>
                                    <td>{user.email}</td>
                                    <td>{user.city}</td>
                                    <td>
                                        <button
                                            onClick={() => {
                                                setUserSelected(user.id);
                                                setUserForm({
                                                    name: user.username,
                                                    age: user.age,
                                                    email: user.email,
                                                    city: user.city
                                                });
                                            }}
                                        >
                                            선택
                                        </button>
                                        <button
                                            onClick={() =>
                                                removeUser.mutate(user.id)
                                            }
                                        >
                                            삭제
                                        </button>
                                    </td>
                                </tr>
                            ))
                        }
                        </tbody>
                    </table>
                </>
            )}

            {tab === "sale" && (
                <>
                    <h1>Sale CRUD</h1>
                    <input
                        name="date"
                        type="date"
                        placeholder="날짜"
                        value={saleForm.date}
                        onChange={changeSale}
                    />
                    <input
                        name="product_code"
                        placeholder="제품코드"
                        value={saleForm.product_code}
                        onChange={changeSale}
                    />
                    <input
                        name="customer_code"
                        placeholder="고객코드"
                        value={saleForm.customer_code}
                        onChange={changeSale}
                    />
                    <input
                        name="promotion_code"
                        placeholder="프로모션코드"
                        value={saleForm.promotion_code}
                        onChange={changeSale}
                    />
                    <input
                        name="channel_code"
                        placeholder="채널코드"
                        value={saleForm.channel_code}
                        onChange={changeSale}
                    />
                    <input
                        name="quantity"
                        placeholder="수량"
                        value={saleForm.quantity}
                        onChange={changeSale}
                    />
                    <br /><br />
                    <button onClick={registerSale}>
                        등록
                    </button>
                    <button
                        disabled={!saleSelected}
                        onClick={modifySale}
                    >
                        수정
                    </button>
                    <p style={{ color: "#888", fontSize: 13 }}>
                        전체 {sales.data?.length ?? 0}건 중 최근 100건만 표시
                    </p>
                    <hr />
                    <table border="1" cellPadding="10" width="100%">
                        <thead>
                        <tr>
                            <th>ID</th>
                            <th>날짜</th>
                            <th>제품코드</th>
                            <th>고객코드</th>
                            <th>프로모션코드</th>
                            <th>채널코드</th>
                            <th>수량</th>
                            <th>관리</th>
                        </tr>
                        </thead>
                        <tbody>
                        {
                            sales.data?.slice(0, 100).map(sale => (
                                <tr key={sale.id}>
                                    <td>{sale.id}</td>
                                    <td>{sale.date}</td>
                                    <td>{sale.product_code}</td>
                                    <td>{sale.customer_code}</td>
                                    <td>{sale.promotion_code}</td>
                                    <td>{sale.channel_code}</td>
                                    <td>{sale.quantity}</td>
                                    <td>
                                        <button
                                            onClick={() => {
                                                setSaleSelected(sale.id);
                                                setSaleForm({
                                                    date: sale.date,
                                                    product_code: sale.product_code,
                                                    customer_code: sale.customer_code,
                                                    promotion_code: sale.promotion_code,
                                                    channel_code: sale.channel_code,
                                                    quantity: sale.quantity
                                                });
                                            }}
                                        >
                                            선택
                                        </button>
                                        <button
                                            onClick={() =>
                                                removeSale.mutate(sale.id)
                                            }
                                        >
                                            삭제
                                        </button>
                                    </td>
                                </tr>
                            ))
                        }
                        </tbody>
                    </table>
                </>
            )}
        </div>
    );
}
export default App;

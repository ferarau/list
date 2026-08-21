function ButtonComponent({ texto, onClick, className = "" }) {
    return (
        <button className={className} onClick={onClick}>
            {texto}
        </button>
    );
}

export default ButtonComponent;
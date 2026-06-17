function ListsComponent() {
    return (
        <>
            <ol>
                <li>
                    Пункт 1
                    <ol>
                        <li>Вложенный пункт</li>
                    </ol>
                </li>
            </ol>

            <ul>
                <li>
                    Пункт A
                    <ul>
                        <li>Вложенный пункт</li>
                    </ul>
                </li>
            </ul>
        </>
    );
}

export default ListsComponent;

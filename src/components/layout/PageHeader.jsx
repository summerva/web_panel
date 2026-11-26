 const PageHeader = (props) => {
    const { title, description } = props;

    return (
        <div className="page-header">
            <h2>{title}</h2>
            <p>{description}</p>
        </div>
    );
}

export default PageHeader;
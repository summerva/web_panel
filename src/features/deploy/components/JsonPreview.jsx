const JsonPreview = ({ deployData }) => {
  return (
    <div className="deploy-json card">
      <h3>Request JSON</h3>

      <pre>{JSON.stringify(deployData, null, 2)}</pre>
    </div>
  );
};

export default JsonPreview;

import { useState } from 'react';
import Button from '../../../components/ui/Button';
export default function DeployJson({ deployData }) {
  const [show, setShow] = useState(false);
  return <div className="deploy-show">
    <Button className="button-secondary show" aria-expanded={show} aria-controls="deploy-json" onClick={() => setShow(prev => !prev)}>{show ? 'Скрыть' : 'Показать JSON'}</Button>
    {show && <div className="json-wrap open" id="deploy-json"><div className="deploy-json card"><h3>Request JSON</h3><pre>{JSON.stringify({ ...deployData, api_key: deployData.api_key ? '[скрыт]' : '' }, null, 2)}</pre></div></div>}
  </div>;
}

import './style.css'

const BarConfig = ({onChangeView}) => {

  return (
    <div className='edition-bar'>
        <label>Config</label>
        {/* <div className='mode-view'>
            <button onClick={() => onChangeView('desktop')}>desktop</button>
            <button onClick={() => onChangeView('mobile')}>mobile</button>
            <button onClick={() => onChangeView('tablet')}>tablet</button>
        </div> */}
        
    </div>
  );
};

export default BarConfig;

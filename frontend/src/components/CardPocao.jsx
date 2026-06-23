import "./Card.css"

function CardPocao({ potion, onRemove, isAdmin }) {

  return (
    <div className="card">
      <img src={potion.img} alt={potion.name} className="card-img" />
      <h3>{potion.name}</h3>
      <p className="card-descript">{potion.descript}</p>
      <p className="card-price">{potion.price} moedas</p>
      
      {!isAdmin ? (
        <button style={{ padding: '10px', backgroundColor: '#4caf50', color: '#fff', border: 'none', borderRadius: '4px', width: '100%' }}>
          Comprar {}
        </button>
      ) : (
        <button onClick={() => onRemove(potion.id)} style={{ padding: '10px', backgroundColor: '#f44336', color: '#fff', border: 'none', borderRadius: '4px', width: '100%' }}>
          Remover {}
        </button>
      )}
    </div>
  );
}

export default CardPocao;
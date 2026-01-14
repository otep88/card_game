import './Card.css'

function Card({ card, onClick }) {
  const isFlipped = card.flipped || card.matched;
  const className = `card${isFlipped ? ' flipped' : ''}${card.matched ? ' matched' : ''}`;

  return (
    <div className={className} onClick={onClick}>
      <div className="face front">{card.icon}</div>
      <div className="face back">❓</div>
    </div>
  );
}

export default Card

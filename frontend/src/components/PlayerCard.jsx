import trophyIcon from '../assets/icons/icon_trophy.png';

function PlayerCard(props) {

  const { player } = props;

  if (!player) {
    return null;
  }

  return (
    <>
      <div className="player-card">
        <div className="player-main-stats">
          <img className="player-icon" src={player.iconUrl} alt={player.name} />
          <h2 className="player-nickname">{player.name}</h2>
          <button className="player-tag">{player.tag}</button>
          <span className="trophies-amount">{player.trophies}</span>
          <img className="trophies-icon" src={trophyIcon} alt="trophies" />
        </div>
      </div>
      <div className="player-leveling">
        <span className="brawlers-amount">{player.brawlersInAcc}</span>
        <span className="gadgets-amount">{player.gadgetsInAcc}</span>
        <span className="star-powers-amount">{player.starPowersInAcc}</span>
        <span className="hyper-charges-amount">{player.hyperChargesInAcc}</span>
        <span className="gears-amount">{player.gearsInAcc}</span>
        <span className="buffies-amount">{player.buffiesInAcc}</span>
      </div>
    </>
  )
}

export default PlayerCard;

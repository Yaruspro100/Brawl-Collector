import trophyIcon from '../assets/icons/icon_trophy.png';

function PlayerCard(props) {

  const { player, brawlers } = props;

  if (!player) {
    return null;
  }

  async function copyTag(text) {
    await navigator.clipboard.writeText(text);
  }

  return (
    <>
      <div className="player-card">
        <div className="player-main-stats">
          <img className="player-icon" src={player.iconUrl} alt={player.name} />
          <h2 className="player-nickname">{player.name}</h2>
          <button className="player-tag" onClick={() => copyTag(player.tag)}>{player.tag}</button>
          <span className="trophies-amount">{player.trophies}</span>
          <img className="trophies-icon" src={trophyIcon} alt="trophies" />
        </div>
      </div>
      <div className="player-leveling">
        <span className="brawlers-amount">Brawlers: {player.brawlersInAcc}/{brawlers.brawlersInGame}</span>
        <span className="gadgets-amount">Gadgets: {player.gadgetsInAcc}/{brawlers.gadgetsInGame}</span>
        <span className="star-powers-amount">Star powers: {player.starPowersInAcc}/{brawlers.starPowersInGame}</span>
        <span className="hyper-charges-amount">Hypercharges: {player.hyperChargesInAcc}/{brawlers.hyperChargesInGame}</span>
        <span className="gears-amount">Gears: {player.gearsInAcc}/{brawlers.gearsInGame}</span>
        <span className="buffies-amount">Buffies: {player.buffiesInAcc}/{brawlers.buffiesInGame}</span>
      </div>
    </>
  )
}

export default PlayerCard;

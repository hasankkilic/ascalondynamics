import { bookingUrl, team } from '../data/team.js';

export function renderTeam(container) {
  container.innerHTML = `
    <div class="team-intro">
      <h2 class="uav-lineup-title" id="team-heading">Ekibimiz</h2>
      <a class="team-book" href="${bookingUrl}" target="_blank" rel="noopener noreferrer">
        <span>Görüşme planla</span> <span aria-hidden="true">↗</span>
      </a>
    </div>
    <ul class="team-list">
      ${team.map(({ name, role, linkedin }) => `
        <li>
          <div>
            <h3>${name}</h3>
            <p>${role}</p>
          </div>
          ${linkedin ? `<a href="${linkedin}" target="_blank" rel="noopener noreferrer" aria-label="${name} LinkedIn">LinkedIn ↗</a>` : ''}
        </li>`).join('')}
    </ul>`;
}

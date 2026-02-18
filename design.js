// NBA Playoff Oracle - Main JavaScript
class PlayoffOracle {
    constructor() {
        this.predictionsUrl = 'predictions.json';
        this.eastContainer = document.getElementById('east-teams');
        this.westContainer = document.getElementById('west-teams');
    }

    async init() {
        try {
            this.showLoading();
            const data = await this.fetchPredictions();
            this.renderTeams(data.teams);
        } catch (error) {
            this.showError('Failed to load playoff probabilities. Please try again later.');
            console.error('Error:', error);
        }
    }

    async fetchPredictions() {
        const response = await fetch(this.predictionsUrl);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return await response.json();
    }

    renderTeams(teams) {
        // Clear loading states
        this.eastContainer.innerHTML = '';
        this.westContainer.innerHTML = '';

        // Sort teams by probability (highest first)
        const sortedTeams = teams.sort((a, b) => b.probability - a.probability);

        // Separate by conference and render
        sortedTeams.forEach(team => {
            const teamCard = this.createTeamCard(team);
            if (team.conference === 'East') {
                this.eastContainer.appendChild(teamCard);
            } else {
                this.westContainer.appendChild(teamCard);
            }
        });
    }

    createTeamCard(team) {
        const card = document.createElement('div');
        card.className = 'team-card';
        
        const probabilityPercent = Math.round(team.probability * 100);
        const barWidth = probabilityPercent;
        
        card.innerHTML = `
            <div class="team-name">${team.name}</div>
            <div class="probability-bar">
                <div class="probability-fill" style="width: ${barWidth}%">
                    ${probabilityPercent}%
                </div>
            </div>
            <div class="team-stats">
                <div class="stat">
                    <span class="stat-label">Defensive Rating</span>
                    <span class="stat-value">${team.defensiveRating || 'N/A'}</span>
                </div>
                <div class="stat">
                    <span class="stat-label">3P%</span>
                    <span class="stat-value">${team.threePointPercent || 'N/A'}</span>
                </div>
            </div>
        `;
        
        return card;
    }

    showLoading() {
        this.eastContainer.innerHTML = '<div class="loading">Loading Eastern Conference probabilities</div>';
        this.westContainer.innerHTML = '<div class="loading">Loading Western Conference probabilities</div>';
    }

    showError(message) {
        this.eastContainer.innerHTML = `<div class="error">${message}</div>`;
        this.westContainer.innerHTML = '';
    }
}

// Initialize the Oracle when page loads
document.addEventListener('DOMContentLoaded', () => {
    const oracle = new PlayoffOracle();
    oracle.init();
});
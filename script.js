function runMontyHall() {
    const trials = parseInt(document.getElementById('monty-trials').value);
    
    if (isNaN(trials) || trials < 100 || trials > 10000000) {
        alert('Please enter a number between 100 and 10,000,000');
        return;
    }

    const btn = event.target;
    const originalHTML = btn.innerHTML;
    btn.disabled = true;
    btn.innerHTML = '<span class="btn-icon">⏳</span> Running...';

    setTimeout(() => {
        let stayWins = 0;
        let switchWins = 0;

        for (let i = 0; i < trials; i++) {
            const prizeDoor = Math.floor(Math.random() * 3);
            const playerChoice = Math.floor(Math.random() * 3);
            
            let hostOpened;
            do {
                hostOpened = Math.floor(Math.random() * 3);
            } while (hostOpened === prizeDoor || hostOpened === playerChoice);
            
            if (playerChoice === prizeDoor) {
                stayWins++;
            }
            
            let switchChoice;
            for (let door = 0; door < 3; door++) {
                if (door !== playerChoice && door !== hostOpened) {
                    switchChoice = door;
                    break;
                }
            }
            if (switchChoice === prizeDoor) {
                switchWins++;
            }
        }

        const stayPercentage = ((stayWins / trials) * 100).toFixed(2);
        const switchPercentage = ((switchWins / trials) * 100).toFixed(2);

        let conclusion = "";
        const switchAdvantage = parseFloat(switchPercentage) - parseFloat(stayPercentage);
        if (switchAdvantage > 15) {
            conclusion = `Switching wins approximately ${switchPercentage}% of the time vs ${stayPercentage}% for staying. The switch strategy gives you a ${(switchAdvantage).toFixed(1)}% advantage!`;
        } else if (switchAdvantage > 5) {
            conclusion = `Switching strategy wins ${switchPercentage}% while staying wins ${stayPercentage}%. Switching provides a clear advantage of about ${(switchAdvantage).toFixed(1)}%.`;
        } else {
            conclusion = `Results show switching wins ~${switchPercentage}% vs ~${stayPercentage}% for staying. The theoretical probability favors switching (2/3 vs 1/3).`;
        }

        document.getElementById('monty-results').classList.remove('hidden');
        document.getElementById('monty-total-trials').textContent = trials.toLocaleString();
        document.getElementById('monty-stay').textContent = `${stayPercentage}%`;
        document.getElementById('monty-switch').textContent = `${switchPercentage}%`;
        document.getElementById('monty-conclusion').textContent = conclusion;

        btn.disabled = false;
        btn.innerHTML = originalHTML;
    }, 50);
}

function runPiApproximation() {
    const samples = parseInt(document.getElementById('pi-samples').value);
    
    if (isNaN(samples) || samples < 100 || samples > 10000000) {
        alert('Please enter a number between 100 and 10,000,000');
        return;
    }

    const btn = event.target;
    const originalHTML = btn.innerHTML;
    btn.disabled = true;
    btn.innerHTML = '<span class="btn-icon">⏳</span> Calculating...';

    setTimeout(() => {
        let pointsInside = 0;

        for (let i = 0; i < samples; i++) {
            const x = Math.random();
            const y = Math.random();
            const distance = Math.sqrt((x - 0.5) ** 2 + (y - 0.5) ** 2);
            
            if (distance <= 0.5) {
                pointsInside++;
            }
        }

        const piEstimate = (4 * pointsInside) / samples;
        const actualPi = Math.PI;
        const error = Math.abs(piEstimate - actualPi).toFixed(6);

        document.getElementById('pi-results').classList.remove('hidden');
        document.getElementById('pi-total-samples').textContent = samples.toLocaleString();
        document.getElementById('pi-inside').textContent = pointsInside.toLocaleString();
        document.getElementById('pi-estimated').textContent = piEstimate.toFixed(6);
        document.getElementById('pi-error').textContent = error;

        btn.disabled = false;
        btn.innerHTML = originalHTML;
    }, 50);
}

function runDiceProbability() {
    const numDice = parseInt(document.getElementById('dice-count').value);
    const targetSum = parseInt(document.getElementById('dice-target').value);
    const numRolls = parseInt(document.getElementById('dice-rolls').value);
    
    const minSum = numDice;
    const maxSum = numDice * 6;
    
    document.getElementById('dice-max').textContent = maxSum;
    
    const targetInput = document.getElementById('dice-target');
    targetInput.min = minSum;
    targetInput.max = maxSum;
    
    if (isNaN(numDice) || numDice < 1 || numDice > 10) {
        alert('Number of dice must be between 1 and 10');
        return;
    }
    if (isNaN(targetSum) || targetSum < minSum || targetSum > maxSum) {
        alert(`Target sum must be between ${minSum} and ${maxSum} for ${numDice} dice`);
        return;
    }
    if (isNaN(numRolls) || numRolls < 100 || numRolls > 10000000) {
        alert('Number of rolls must be between 100 and 10,000,000');
        return;
    }

    const btn = event.target;
    const originalHTML = btn.innerHTML;
    btn.disabled = true;
    btn.innerHTML = '<span class="btn-icon">⏳</span> Simulating...';

    setTimeout(() => {
        let timesAchieved = 0;

        for (let i = 0; i < numRolls; i++) {
            let sum = 0;
            for (let d = 0; d < numDice; d++) {
                sum += Math.floor(Math.random() * 6) + 1;
            }
            
            if (sum === targetSum) {
                timesAchieved++;
            }
        }

        const empiricalProbability = ((timesAchieved / numRolls) * 100).toFixed(2);
        const theoreticalProbability = calculateTheoreticalDiceProbabilityMulti(numDice, targetSum);

        document.getElementById('dice-results').classList.remove('hidden');
        document.getElementById('dice-total-rolls').textContent = numRolls.toLocaleString();
        document.getElementById('dice-count-display').textContent = numDice;
        document.getElementById('dice-target-display').textContent = targetSum;
        document.getElementById('dice-achieved').textContent = timesAchieved.toLocaleString();
        document.getElementById('dice-probability').textContent = `${empiricalProbability}%`;
        document.getElementById('dice-theoretical').textContent = `${theoreticalProbability}%`;

        btn.disabled = false;
        btn.innerHTML = originalHTML;
    }, 50);
}

function runBirthdayParadox() {
    const numPeople = parseInt(document.getElementById('birthday-people').value);
    const numTrials = parseInt(document.getElementById('birthday-trials').value);
    
    if (isNaN(numPeople) || numPeople < 2 || numPeople > 100) {
        alert('Number of people must be between 2 and 100');
        return;
    }
    if (isNaN(numTrials) || numTrials < 100 || numTrials > 100000) {
        alert('Number of trials must be between 100 and 100,000');
        return;
    }

    const btn = event.target;
    const originalHTML = btn.innerHTML;
    btn.disabled = true;
    btn.innerHTML = '<span class="btn-icon">⏳</span> Running...';

    setTimeout(() => {
        let sharedBirthdays = 0;

        for (let t = 0; t < numTrials; t++) {
            const birthdays = [];
            let hasShared = false;
            
            for (let i = 0; i < numPeople; i++) {
                const birthday = Math.floor(Math.random() * 365) + 1;
                
                if (birthdays.includes(birthday)) {
                    hasShared = true;
                    break;
                }
                birthdays.push(birthday);
            }
            
            if (hasShared) {
                sharedBirthdays++;
            }
        }

        const probability = ((sharedBirthdays / numTrials) * 100).toFixed(2);

        let explanation = "";
        const prob = parseFloat(probability);
        if (prob >= 90) {
            explanation = `With ${numPeople} people, there's a ${probability}% chance of at least two sharing a birthday. This is extremely likely - almost certain!`;
        } else if (prob >= 70) {
            explanation = `With ${numPeople} people, there's a ${probability}% chance of a shared birthday. This high probability surprises most people!`;
        } else if (prob >= 50) {
            explanation = `With ${numPeople} people, there's a ${probability}% chance - more likely than not! The birthday paradox shows how counter intuitive probability can be.`;
        } else if (prob >= 30) {
            explanation = `With ${numPeople} people, there's a ${probability}% chance of a shared birthday. As the group grows, this probability increases dramatically.`;
        } else {
            explanation = `With ${numPeople} people, there's only a ${probability}% chance. You need about 23 people for a 50% chance - the famous birthday paradox!`;
        }

        document.getElementById('birthday-results').classList.remove('hidden');
        document.getElementById('birthday-people-display').textContent = numPeople;
        document.getElementById('birthday-trials-display').textContent = numTrials.toLocaleString();
        document.getElementById('birthday-shared').textContent = sharedBirthdays.toLocaleString();
        document.getElementById('birthday-probability').textContent = `${probability}%`;
        document.getElementById('birthday-explanation').textContent = explanation;

        btn.disabled = false;
        btn.innerHTML = originalHTML;
    }, 50);
}

function calculateTheoreticalDiceProbability(targetSum) {
    const waysToMakeSum = {
        2: 1, 3: 2, 4: 3, 5: 4, 6: 5, 7: 6,
        8: 5, 9: 4, 10: 3, 11: 2, 12: 1
    };

    const ways = waysToMakeSum[targetSum];
    const totalOutcomes = 36;
    const probability = ((ways / totalOutcomes) * 100).toFixed(2);
    
    return probability;
}

function calculateTheoreticalDiceProbabilityMulti(numDice, targetSum) {
    const minSum = numDice;
    const maxSum = numDice * 6;
    
    if (targetSum < minSum || targetSum > maxSum) {
        return "0.00";
    }
    
    let ways = { 0: 1 };
    
    for (let d = 0; d < numDice; d++) {
        const newWays = {};
        for (const sum in ways) {
            const currentWays = ways[sum];
            const currentSum = parseInt(sum);
            for (let roll = 1; roll <= 6; roll++) {
                const newSum = currentSum + roll;
                newWays[newSum] = (newWays[newSum] || 0) + currentWays;
            }
        }
        ways = newWays;
    }
    
    const totalOutcomes = Math.pow(6, numDice);
    const waysToTarget = ways[targetSum] || 0;
    const probability = ((waysToTarget / totalOutcomes) * 100).toFixed(2);
    
    return probability;
}

function updateDiceMax() {
    const numDice = parseInt(document.getElementById('dice-count').value) || 2;
    const maxSum = numDice * 6;
    const targetInput = document.getElementById('dice-target');
    
    document.getElementById('dice-max').textContent = maxSum;
    
    targetInput.min = numDice;
    targetInput.max = maxSum;
    
    if (parseInt(targetInput.value) > maxSum) {
        targetInput.value = Math.floor((numDice + maxSum) / 2);
    }
    if (parseInt(targetInput.value) < numDice) {
        targetInput.value = numDice;
    }
}

document.addEventListener('DOMContentLoaded', function() {
    updateDiceMax();
    
    document.getElementById('dice-count').addEventListener('input', updateDiceMax);
    document.getElementById('dice-count').addEventListener('change', updateDiceMax);
    
    const inputs = [
        'monty-trials', 'pi-samples', 'dice-count',
        'dice-target', 'dice-rolls', 'birthday-people', 'birthday-trials'
    ];
    
    inputs.forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.addEventListener('keypress', function(e) {
                if (e.key === 'Enter') {
                    if (id === 'monty-trials') runMontyHall();
                    else if (id === 'pi-samples') runPiApproximation();
                    else if (id === 'dice-count' || id === 'dice-target' || id === 'dice-rolls') runDiceProbability();
                    else if (id === 'birthday-people' || id === 'birthday-trials') runBirthdayParadox();
                }
            });
        }
    });
    
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
});

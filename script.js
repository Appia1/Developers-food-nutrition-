
    const addMealBtn = document.getElementById('addMealBtn');
    const mealList = document.getElementById('mealList');
    const mealSound = document.getElementById('mealSound');

    // Load meals from localStorage or start empty
    let meals = JSON.parse(localStorage.getItem('meals')) || [];

    // Render saved meals on page load
    renderMeals();

    // Helper function to format current time as "HH:MM"
    function getCurrentTimeHHMM() {
      const now = new Date();
      const h = String(now.getHours()).padStart(2, '0');
      const m = String(now.getMinutes()).padStart(2, '0');
      return `${h}:${m}`;
    }

    // Add a meal
    addMealBtn.addEventListener('click', () => {
      const mealTime = document.getElementById('mealTime').value;
      const mealType = document.getElementById('mealType').value;

      if (!mealTime) {
        alert('Please select a time for the meal!');
        return;
      }

      if (!mealType) {
        alert('Please enter a meal type!');
        return;
      }

      const meal = { time: mealTime, type: mealType, notified: false };
      meals.push(meal);
      localStorage.setItem('meals', JSON.stringify(meals));
      renderMeals();
    });

    // Render the meal list
    function renderMeals() {
      mealList.innerHTML = '';
      meals.sort((a, b) => a.time.localeCompare(b.time));

      meals.forEach((meal, index) => {
        const li = document.createElement('li');
        li.textContent = `${meal.time} - ${meal.type}`;

        const delBtn = document.createElement('button');
        delBtn.textContent = 'Remove';
        delBtn.style.marginLeft = '10px';
        delBtn.onclick = () => {
          meals.splice(index, 1);
          localStorage.setItem('meals', JSON.stringify(meals));
          renderMeals();
        };

        li.appendChild(delBtn);
        mealList.appendChild(li);
      });
    }

    // Notification + sound checker
    setInterval(() => {
      const currentTime = getCurrentTimeHHMM();

      meals.forEach(meal => {
        // Trigger notification if not yet notified and time reached
        if (!meal.notified && currentTime >= meal.time) {
          // Play sound
          mealSound.play().catch(err => console.log('Audio play failed:', err));

          // Show notification or fallback alert
          if (Notification.permission === 'granted') {
            new Notification(`Time to eat: ${meal.type}`);
          } else {
            alert(`Time to eat: ${meal.type}`);
          }

          // Mark as notified to prevent repeating
          meal.notified = true;
        }
      });

      // Save updated meals with notified flags
      localStorage.setItem('meals', JSON.stringify(meals));
    }, 10000); // check every 10 seconds

    // Request notification permission on page load
    if ("Notification" in window) {
      Notification.requestPermission();
    }

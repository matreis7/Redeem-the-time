// PRODUCTIVITY CHART AND ANALYTICS

let productivityChart;

function renderProductivityChart(tasks, timeEntries){
    const taskTotals = {};

    timeEntries.forEach(entry => {
        const task = tasks.find(t => t._id === entry.task);

        if(task){
            taskTotals[task.title] = (taskTotals[task.title] || 0) + entry.durationMinutes;
        }
    });

    const labels = Object.keys(taskTotals);
    const values = Object.values(taskTotals);

    const ctx = document.getElementById('productivity-chart');

    if(productivityChart){
        productivityChart.destroy();
    }

    productivityChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels, 
            datasets: [{
                label: 'Minutes spent',
                data: values,
                backgroundColor: '#3984d6'
            }]
        },
        options: {
            responsive: true,
            scales: {
                y:{ beginAtZero: true }
            }
        }
    });
}

// LOAD AND DISPLAY DASHBOARD DATA
async function loadDashboard(){
    try {
        const [tasksResponse, timeResponse, goalsResponse] = await Promise.all([
            fetch('/tasks'),
            fetch('/time-entries'),
            fetch('/goals'),
        ]);

        if(!tasksResponse.ok || !timeResponse.ok || !goalsResponse.ok){
            throw new Error('Could not load dashboard data');
        }

        const tasks = await tasksResponse.json();
        const timeEntries = await timeResponse.json();
        const goals = await goalsResponse.json();

        renderProductivityChart(tasks, timeEntries);

        //update summary cards
        document.getElementById('completed-task').textContent 
            = tasks.filter(task => task.completed).length;

        const today = new Date().toDateString();

        const minutesToday = timeEntries
            .filter(entry => new Date(entry.date).toDateString() === today)
            .reduce((total,entry) => total + entry.durationMinutes, 0);

        document.getElementById('time-today').textContent = 
            `${minutesToday} minutes`;
        
        const activeGoals = goals.filter(goal =>
            new Date(goal.startDate) <= new Date() &&
            new Date(goal.endDate) >= new Date()
        );

        document.getElementById('active-goals').textContent =
            activeGoals.length;

        // display tasks
        const taskList = document.getElementById('task-list');
        taskList.replaceChildren();

        tasks.forEach(task => {
            const item = document.createElement('div');

            const title = document.createElement('span');
            title.textContent = 
                `${task.title} - ${task.completed ? 'Completed' : 'Pending'}`;

                //edit button
                const editButton = document.createElement('button');
                editButton.textContent = 'Edit';

                editButton.addEventListener('click', () => {
                    editTask(task);
                });

                //complete button
                const completeButton = document.createElement('button');
                completeButton.textContent = task.completed ? 'Mark Pending' : 'Complete';

                completeButton.addEventListener('click', () =>{
                    toggleTaskCompletion(task);
                });
                
                // delete button
                const deleteButton = document.createElement('button');
                deleteButton.textContent = 'Delete';

                deleteButton.addEventListener('click', () => {
                    deleteTask(task._id);
                });

                item.appendChild(title);
                item.appendChild(editButton);
                item.appendChild(completeButton);
                item.appendChild(deleteButton);

                taskList.appendChild(item);
        });

        // display time entries
        const timeList = document.getElementById('time-entry-list');
        timeList.replaceChildren();

        timeEntries.forEach(entry => {
            const task = tasks.find(t => t._id === entry.task);
            const item = document.createElement('div');
            
            const description = document.createElement('span');
            description.textContent = 
            `${task ? task.title : 'Unkown task'} - ${entry.durationMinutes} minutes`;

            const editButton = document.createElement('button');
            editButton.textContent = 'Edit';
            editButton.addEventListener('click', () => editTimeEntry(entry));

            const deleteButton = document.createElement('button');
            deleteButton.textContent = 'Delete';
            deleteButton.addEventListener('click', () => deleteTimeEntry(entry._id));

            item.append(description, editButton, deleteButton);
            timeList.appendChild(item);
        });

        // display goals
        const goalList = document.getElementById('goal-list');
        goalList.replaceChildren();

        goals.forEach(goal => {
            const item = document.createElement('div');

            const description = document.createElement('span');
            description.textContent = `${goal.title} - ${goal.targetMinutes} minutes (${goal.period})`;

            const editButton = document.createElement('button');
            editButton.textContent = 'Edit';
            editButton.addEventListener('click', () => editGoal(goal));

            const deleteButton = document.createElement('button');
            deleteButton.textContent = 'Delete';
            deleteButton.addEventListener('click', () => deleteGoal(goal._id));

            item.append(description, editButton, deleteButton);
            goalList.appendChild(item);
        })

    } catch (error) {
        console.error('Dashboard error:', error);
    }
}

// FORM SUBMISSIONS (CREATE OPERATIONS)

//create a new task
document.getElementById('task-form').addEventListener('submit', async (event) =>{
    event.preventDefault();

    const taskData={
        title: document.getElementById('task-title').value,
        description: document.getElementById('task-description').value,
        dueDate: document.getElementById('task-due-date').value
    };

    try {
        const response = await fetch('/tasks', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(taskData)
        });

        if(!response.ok){
            throw new Error('Could not create task');
        }

        document.getElementById('task-form').reset();

        await loadDashboard();

    } catch (error) {
        console.error('Task creation error:', error);
    }
});

//create a new time entry
document.getElementById('time-entry-form').addEventListener('submit', async (event) => {
    event.preventDefault();

    const timeEntryData={
        task: document.getElementById('time-task').value,
        durationMinutes: Number(document.getElementById('duration-minutes').value),
        note: document.getElementById('time-note').value
    };

    try {
        const response = await fetch('/time-entries', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(timeEntryData)
        });

        if(!response.ok){
            throw new Error('Could not record time');
        }

        document.getElementById('time-entry-form').reset();

        await loadDashboard();

    } catch (error) {
        console.error('Time tracking error:', error);
    }
});

//create a new goal
document.getElementById('goal-form').addEventListener('submit', async (event) =>{
    event.preventDefault();

    const goalData={
        title: document.getElementById('goal-title').value,
        description: document.getElementById('goal-description').value,
        targetMinutes: document.getElementById('goal-target').value,
        period: document.getElementById('goal-period').value,
        startDate: document.getElementById('goal-start').value,
        endDate: document.getElementById('goal-end').value
    };

    try {
        const response = await fetch('/goals', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(goalData)
        });

        if(!response.ok){
            const error = await response.json();
            throw new Error(error.message);
        }

        document.getElementById('goal-form').reset();

        await loadDashboard();

    } catch (error) {
        console.error('Goal creation error:', error);
    }
});

// LOAD TASKS INTO TIME TRACKING DROPDOWN
async function loadTaskOptions(){
    try {
        const response = await fetch('/tasks');
        const tasks = await response.json();

        const taskSelect = document.getElementById('time-task');

        taskSelect.replaceChildren();

        const defaultOption = document.createElement('option');
        defaultOption.value = '';
        defaultOption.textContent = 'Select a task';

        taskSelect.appendChild(defaultOption);

        tasks.forEach(task => {
            const option = document.createElement('option');

            option.value = task._id;
            option.textContent = task.title;

            taskSelect.appendChild(option);
        });
    } catch (error) {
        console.error('Error loading tasks:', error);
    }
}

// TASK ACTIONS (UPDATE AND DELETE)

//complete task
async function toggleTaskCompletion(task){
    try {
        const response = await fetch(`/tasks/${task._id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                completed: !task.completed
            })
        });

        if(!response.ok){
            throw new Error('Could not update task status');
        }

        await loadDashboard();

    } catch (error) {
        console.error('Task completion error:', error);
    }
}

//edit a task function
async function editTask(task){
    const title = prompt('Enter the new task title:', task.title);

    if(title === null || title.trim() === ''){
        return
    }

    const description = prompt(
        'Enter the new description:', 
        task.description || ''
    );

    if(description === null){
        return
    }

    const dueDate = prompt(
        'Enter the new due date (YYYY-MM-DD):',
        task.dueDate ? task.dueDate.slice(0,10) : ''
    );

    if(dueDate === null){
        return
    }

    try {
        const response = await fetch(`/tasks/${task._id}`,{
            method: 'PUT',
            headers:{
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                title: title,
                description: description,
                dueDate: dueDate
            })
        });

        if(!response.ok){
            throw new Error('Could not update task');
        }

        await loadTaskOptions();
        await loadDashboard();
    } catch (error) {
        console.error('Task update error:', error)
    }
}

//delete a task function
async function deleteTask(id) {
    const confirmed = confirm('Are you sure you want to delete this task?');

    if(!confirmed){
        return
    }

    try {
        const response = await fetch(`/tasks/${id}`,{
            method: 'DELETE'
        });

        if(!response.ok){
            throw new Error('Could not delete task');
        }

        await loadTaskOptions();
        await loadDashboard();
    } catch (error) {
        console.error('Task deletion error:', error)
    }
}

// TIME ENTRY ACTIONS (UPDATE AND DELETE)

// edit a time entry function
async function editTimeEntry(entry){
    const duration = prompt('Enter duration in minutes:', entry.durationMinutes);

    if(duration === null) return;

    const minutes = Number(duration);
    
    if(!Number.isInteger(minutes) || minutes < 1){
        alert('Please enter a valid number of minutes.');
        return;
    }

    const note = prompt('Enter a note', entry.note || '');

    if(note === null) return;

    try {
        const response = await fetch(`/time-entries/${entry._id}`,{
            method: 'PUT',
            headers:{
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                durationMinutes: minutes,
                note: note
            })
        });

        if(!response.ok){
            throw new Error('Could not update time entry');
        }

        await loadDashboard();
    } catch (error) {
        console.error('Time entry update error:', error)
    }
}

// delete time entry function
async function deleteTimeEntry(id) {
    if(!confirm('Are you sure you want to delete this time entry?')){
        return
    };

    try {
        const response = await fetch(`/time-entries/${id}`,{
            method: 'DELETE'
        });

        if(!response.ok){
            throw new Error('Could not delete time entry');
        }

        await loadDashboard();
    } catch (error) {
        console.error('Time entry deletion error:', error)
    }
}

// GOAL ACTIONS (UPDATE AND DELETE)

//edit a goal
async function editGoal(goal){
    const title = prompt('Goal title:', goal.title);
    if(title === null || title.trim() === '') return;

    const description = prompt(
        'Description:',
        goal.description || ''
    );
    if(description === null) return;
    
    const targetMinutes = prompt(
        'Target minutes:',
        goal.targetMinutes
    );

    if(targetMinutes === null) return;

    const minutes = Number(targetMinutes);

    if(!Number.isInteger(minutes) || minutes < 1){
        alert('Enter a valid target of at least 1 minute.');
        return;
    }

    const period = prompt(
        'Period (daily, weekly, monthly):', 
        goal.period
    );

    if(period === null) return;

    if(!['daily', 'weekly', 'monthly'].includes(period)){
        alert('Invalid period.');
        return;
    }

    const startDate = prompt(
        'Start date (YYYY-MM-DD):', 
        goal.startDate.slice(0,10)
    );

    if(startDate === null) return;

    const endDate = prompt(
        'End date (YYYY-MM-DD):', 
        goal.endDate.slice(0,10)
    );

    if(endDate === null) return;

    if(new Date(endDate) <= new Date(startDate)){
        alert('End date must be after start date.');
        return
    }

    try {
        const response = await fetch(`/goals/${goal._id}`,{
            method: 'PUT',
            headers:{
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                title,
                description,
                targetMinutes: minutes,
                period,
                startDate,
                endDate
            })
        });

        if(!response.ok){
            throw new Error('Could not update goal');
        }

        await loadDashboard();
    } catch (error) {
        console.error('Goal update error:', error)
    }
}

//delete a goal
async function deleteGoal(id) {
    if(!confirm('Are you sure you want to delete this goal?')){
        return
    };

    try {
        const response = await fetch(`/goals/${id}`,{
            method: 'DELETE'
        });

        if(!response.ok){
            throw new Error('Could not delete goal');
        }

        await loadDashboard();
    } catch (error) {
        console.error('Goal deletion error:', error)
    }
}

// INITIALISE DASHBOARD
loadTaskOptions();
loadDashboard();



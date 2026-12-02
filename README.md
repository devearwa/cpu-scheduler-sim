# CPU Scheduling Algorithms Simulator

An interactive web app that simulates two CPU scheduling algorithms
and visualizes the execution step by step.

**Live demo:** https://YOUR-USERNAME.github.io/YOUR-REPO/

## Algorithms
- **FCFS** (First-Come, First-Served)
- **Priority Scheduling** (Non-Preemptive).
  A **lower number means higher priority** (1 = highest).

## Features
- Input: number of processes, Arrival Time, Burst Time, and Priority (for Priority).
- Gantt Chart showing the execution timeline, including IDLE time.
- Step-by-step execution (Next / Back / Auto Play / Reset) showing the
  current time, running process, Ready Queue, and remaining time of each process.
- Metrics for each process and the average: Completion Time (CT),
  Turnaround Time (TAT), and Waiting Time (WT).

## How to use
1. Choose the algorithm and the number of processes
2. Enter AT and BT (and Priority if needed) for each process
3. Click **Run Simulation**, then use **Next** to move step by step

## Formulas
- TAT = CT - AT
- WT = TAT - BT

## How to run locally
Download the project and open `index.html` in any browser

## Team member 
- Arwa
- Laila
- Yusra
- Mawadah
- solaf

Course: Operating Systems

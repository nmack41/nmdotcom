<template>
  <div class="redirect-page">
    <div class="redirect-card">
      <h1>My Climbing Dashboard</h1>
      <p>
        My climbing analytics have moved to <strong>Onsightful</strong>, a
        dedicated climbing analytics app I built that pulls the same
        Mountain Project data with a lot more detail.
      </p>
      <a
        href="https://onsightful.com/user/201253016/nick-mackowski"
        target="_blank"
        rel="noopener noreferrer"
        class="dashboard-link"
      >
        View my Dashboard on Onsightful
      </a>
    </div>
  </div>
</template>

<style scoped>
.redirect-page {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 60vh;
  padding: 20px;
}

.redirect-card {
  max-width: 480px;
  text-align: center;
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  padding: 40px 30px;
}

.redirect-card h1 {
  color: #2c3e50;
  margin-bottom: 15px;
}

.redirect-card p {
  color: #555;
  margin-bottom: 25px;
  line-height: 1.5;
}

.dashboard-link {
  display: inline-block;
  background-color: #2e86c1;
  color: white;
  text-decoration: none;
  border-radius: 4px;
  padding: 12px 24px;
  font-size: 16px;
  font-weight: 500;
  transition: background-color 0.2s;
}

.dashboard-link:hover {
  background-color: #2874a6;
}
</style>

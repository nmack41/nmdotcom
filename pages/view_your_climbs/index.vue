<template>
  <div class="dashboard-container">
    <div class="header">
      <h1>View Your Climbs</h1>
      <p>See your climbing stats and progress on Onsightful</p>
    </div>

    <div class="input-form">
      <div class="form-card">
        <h3>Enter Your Mountain Project Info</h3>
        <form @submit.prevent="viewDashboard">
          <div class="form-group">
            <label for="userId">User ID:</label>
            <input
              type="text"
              id="userId"
              v-model="userId"
              placeholder="e.g. 201253016"
              class="form-input"
            />
          </div>
          <div class="form-group">
            <label for="userName">Username:</label>
            <input
              type="text"
              id="userName"
              v-model="userName"
              placeholder="e.g. nick-mackowski"
              class="form-input"
            />
          </div>
          <button type="submit" class="load-btn" :disabled="!isValid">
            View my Climbs on Onsightful
          </button>
        </form>
        <p v-if="lastOpenedUrl" class="fallback-note">
          If a new tab didn't open,
          <a
            :href="lastOpenedUrl"
            target="_blank"
            rel="noopener noreferrer"
            >click here</a
          >.
        </p>
      </div>
      <div class="example-section">
        <p>Need help finding your Mountain Project ID?</p>
        <ol>
          <li>Log into your Mountain Project account</li>
          <li>Go to your profile page</li>
          <li>
            Look at the URL:
            https://www.mountainproject.com/user/[USER-ID]/[USERNAME]
          </li>
        </ol>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "ViewYourClimbs",
  data() {
    return {
      userId: "",
      userName: "",
      lastOpenedUrl: "",
    };
  },
  computed: {
    isValid() {
      return this.userId.trim() !== "" && this.userName.trim() !== "";
    },
  },
  watch: {
    userId() {
      this.lastOpenedUrl = "";
    },
    userName() {
      this.lastOpenedUrl = "";
    },
  },
  methods: {
    viewDashboard() {
      if (!this.isValid) return;

      const url = `https://onsightful.com/user/${encodeURIComponent(
        this.userId.trim()
      )}/${encodeURIComponent(this.userName.trim())}`;

      this.lastOpenedUrl = url;
      window.open(url, "_blank", "noopener,noreferrer");
    },
  },
};
</script>

<style scoped>
.dashboard-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
  font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
}

.header {
  text-align: center;
  margin-bottom: 30px;
}

.header h1 {
  color: #2c3e50;
  margin-bottom: 5px;
}

.input-form {
  max-width: 600px;
  margin: 0 auto;
}

.form-card {
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  padding: 25px;
  margin-bottom: 20px;
}

.form-group {
  margin-bottom: 15px;
}

.form-group label {
  display: block;
  margin-bottom: 5px;
  font-weight: 500;
}

.form-input {
  width: 100%;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 16px;
}

.load-btn {
  background-color: #2e86c1;
  color: white;
  border: none;
  border-radius: 4px;
  padding: 10px 20px;
  font-size: 16px;
  cursor: pointer;
  width: 100%;
  margin-top: 10px;
}

.load-btn:disabled {
  background-color: #aaa;
  cursor: not-allowed;
}

.fallback-note {
  margin-top: 12px;
  font-size: 14px;
  color: #777;
  text-align: center;
}

.example-section {
  background-color: #f5f5f5;
  border-radius: 8px;
  padding: 15px;
  margin-top: 20px;
}

.example-section ol {
  margin: 10px 0 0 20px;
}

.example-section li {
  margin-bottom: 5px;
}
</style>

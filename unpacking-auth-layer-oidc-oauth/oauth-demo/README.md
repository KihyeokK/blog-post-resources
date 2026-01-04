# OAuth Demo

## Running the Application

1. **Install dependencies**
    ```bash
    npm install
    ```

2. **Set up environment variables**
    Create a `.env` file in the project root with your OAuth credentials:
    ```
    CLIENT_ID=your_client_id
    CLIENT_SECRET=your_client_secret
    REDIRECT_URI=http://localhost:3000/callback
    ```

3. **Start the application**
    ```bash
    node index.js
    ```

4. **Open your browser**
    Navigate to `http://localhost:3000`

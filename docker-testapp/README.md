# docker-testapp
![image.png](attachment:43b4c007-6680-4fe2-ba69-7d08d380509c:image.png)

### **Method 2: The Docker Compose Approach (Recommended)**

This is the standard way to work. You save a file, and then you can start/stop everything with one word.

### **1. Create a file named `docker-compose.yaml`**

Copy and paste this into a file.

```yaml
version: '3.8'

services:
  # The Database Service
  mongo:
    image: mongo
    container_name: mongo
    restart: always
    ports:
      - 27017:27017
    environment:
      MONGO_INITDB_ROOT_USERNAME: admin
      MONGO_INITDB_ROOT_PASSWORD: password

  # The Web Interface Service
  mongo-express:
    image: mongo-express
    container_name: mongo-express
    restart: always
    ports:
      - 8081:8081
    environment:
      # Connection string to find the database
      ME_CONFIG_MONGODB_URL: mongodb://admin:password@mongo:27017/
      # Login credentials for the Web UI
      ME_CONFIG_BASICAUTH_USERNAME: admin
      ME_CONFIG_BASICAUTH_PASSWORD: password
    depends_on:
      - mongo

```

### NOTE : A Docker Compose (YAML) file doesn't need explicit network commands because **Docker Compose automatically creates a default network for all services defined within the file**, allowing them to communicate by service name.

### **2. Run it**

Open your terminal in the same folder as the file and run:

```bash
docker-compose up -d

```

### **3. Stop it**

```bash
docker-compose down

```

---
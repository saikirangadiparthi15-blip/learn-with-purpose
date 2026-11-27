
# Use Python 3.12
FROM python:3.12-slim

# Set working directory
WORKDIR /app

# Python configuration
ENV PYTHONDONTWRITEBYTECODE=1
ENV PYTHONUNBUFFERED=1

# Copy backend dependencies
COPY backend/requirements.txt .

# Install required packages
RUN pip install --no-cache-dir -r requirements.txt

# Copy backend application
COPY backend/ .

# Backend server port
EXPOSE 8000

# Start Learn With Purpose backend
CMD ["sh", "-c", "uvicorn main:app --host 0.0.0.0 --port ${PORT:-8000}"]

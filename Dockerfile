
# Use Python as the base image
FROM python:3.12-bookworm

# Set working directory inside the container
WORKDIR /app

# Copy requirements first
COPY requirements.txt .

# Install Python dependencies
RUN pip install --no-cache-dir -r requirements.txt

# Copy the complete application
COPY . .

# Expose Flask application port
EXPOSE 5000

# Start Flask using Gunicorn
CMD ["gunicorn", "--workers", "1", "--bind", "0.0.0.0:5000", "app:app"]

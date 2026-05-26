FROM python:3.11-slim

RUN apt-get update && apt-get install -y --no-install-recommends \
        unixodbc \
        odbc-mariadb \
    && rm -rf /var/lib/apt/lists/*

RUN printf '[MariaDB ODBC 3.2 Driver]\nDriver=/usr/lib/x86_64-linux-gnu/libmaodbc.so\n' > /etc/odbcinst.ini

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

EXPOSE 5000

CMD ["python", "app.py"]

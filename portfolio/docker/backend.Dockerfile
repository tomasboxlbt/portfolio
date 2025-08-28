
FROM python:3.11-slim
WORKDIR /app
COPY backend ./backend
RUN pip install -r backend/requirements.txt
ENV FLASK_ENV=production
EXPOSE 5000
WORKDIR /app/backend
CMD ["python","app.py"]

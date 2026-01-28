# Use a lightweight Nginx image
FROM nginx:alpine

# Copy all your website files from the current folder to the Nginx web root inside the image
COPY . /usr/share/nginx/html

# Inform Docker that the container listens on port 80 at runtime
EXPOSE 80
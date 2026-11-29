FROM node:22-alpine

RUN npm install -g firebase-tools

WORKDIR /app
COPY ./firebase-emulator/firebase.json /app/firebase.json

EXPOSE 9099 9100

CMD ["firebase", "emulators:start", "--project", "demo-project"]

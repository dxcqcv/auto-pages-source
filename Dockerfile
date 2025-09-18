# FROM tailor/docker-libvips:node-8.6
FROM appier/libvips-nodejs:9.2.0_8.4.5

# RUN yarn global add node-gyp

# RUN apt-get autoclean

# RUN apt-get install build-essential

# RUN apt-get autoclean


# Create app directory
WORKDIR /usr/src/app

# Install app dependencies
# A wildcard is used to ensure both package.json AND package-lock.json are copied
# where available (npm@5+)
COPY package.json ./

# RUN npm cache verify
# RUN npm install

# RUN apt-get autoclean
# RUN apt-get autoremove

# If you are building your code for production
RUN npm install --only=production

# Bundle app source
COPY . .

EXPOSE 8080
CMD [ "npm", "run", "backend" ]

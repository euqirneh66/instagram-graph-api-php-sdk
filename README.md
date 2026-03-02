# instagram-graph-api-typescript-sdk

This repository contains the open source TypeScript SDK that allows you to access the Instagram Graph API from your Node.js app.

## Installation

### NPM

Run this command:

```bash
npm install axios
```

And include the SDK in your project.

## Usage

Simple GET example of a user's profile and media posts.
```typescript
import { BusinessDiscovery } from './ts/index';

const config = { // instantiation config params
    user_id: '<IG_USER_ID>',
    username: '<USERNAME>', // string of the Instagram account username to get data on
    access_token: '<ACCESS_TOKEN>',
};

// instantiate business discovery for a user
const businessDiscovery = new BusinessDiscovery( config );

// initial business discovery
const userBusinessDiscovery = await businessDiscovery.getSelf();
```

Simple POST example of posting an image to an Instagram account.
```typescript
import { Media, MediaPublish } from './ts/index';

const config = { // instantiation config params
    user_id: '<USER_ID>',
    access_token: '<ACCESS_TOKEN>',
};

// instantiate user media
const media = new Media( config );

const imageContainerParams = { // container parameters for the image post
    caption: '<CAPTION>', // caption for the post
    image_url: '<IMAGE_URL>', // url to the image must be on a public server
};

// create image container
const imageContainer = await media.create( imageContainerParams );

// get id of the image container
const imageContainerId = imageContainer.id;

// instantiate media publish
const mediaPublish = new MediaPublish( config );

// post our container with its contents to instagram
const publishedPost = await mediaPublish.create( imageContainerId );
```

Example of a custom request.
```typescript
import { Instagram } from './ts/index';

// first we have to instantiate the core Instagram class with our access token
const instagram = new Instagram( {
    access_token: '<ACCESS_TOKEN>'
} );

/**
 * Here we are making our request to instagram and specify the endpoint along with our custom params.
 * There is a custom function for get, post, and delete.
 *     await instagram.get()
 *     await instagram.post()
 *     await instagram.delete()
 *
 * Here is the skeleton for the customized call.
 */
const response = await instagram.get( {
    endpoint: '/<ENDPOINT>',
    params: { // query params key/values must match what IG API is expecting for the endpoint
        '<KEY>': '<VALUE>',
        '<KEY>': '<VALUE>',
        // ...
    }
} );
```

## Documentation

See the [Wiki](https://github.com/jstolpe/instagram-graph-api-php-sdk/wiki) for the complete documentation.

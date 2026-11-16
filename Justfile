test:
    npm test

test-full:
    npm run test:coverage

test-watch:
    npm run test:watch

dev:
    npm run dev

build:
    npm run build

polish:
    npm run lint

ci: polish test-full

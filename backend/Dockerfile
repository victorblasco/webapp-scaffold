FROM ruby:3.2.3-slim

# Install dependencies
RUN apt-get update && apt-get install -y --no-install-recommends \
  build-essential \
  git \
  libpq-dev \
  libxml2-dev \
  libxslt-dev \
  nodejs \
  postgresql-client \
  && rm -rf /var/lib/apt/lists/*

# Install the correct bundler version
RUN gem install bundler:2.5.7

ENV APP_PATH /opt/app
RUN mkdir -p $APP_PATH
WORKDIR $APP_PATH

# Force serial compilation to avoid GCC seg faults
ENV MAKE="make -j1"
ENV MAKEFLAGS="-j1"


COPY Gemfile Gemfile.lock* ./
RUN bundle config set --local jobs 1 && \
    bundle install --retry 3

COPY . .

EXPOSE 3000

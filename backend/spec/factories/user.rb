FactoryBot.define do
  factory :user do
    email {  Faker::Internet.email }
    password { Faker::Internet.password(min_length: 8) }
    name { Faker::Name.name }
    api_key { Faker::Alphanumeric.alphanumeric(number: 10) }
    # Auth::UserAuthenticator refuses a user with no `verified_at`, so a factory
    # that leaves it nil builds an account that cannot log in — which is not
    # what "a user" means anywhere these specs use one. The unverified case is a
    # trait, and is covered on its own.
    verified_at { Time.current }

    trait :unverified do
      verified_at { nil }
    end
  end
end

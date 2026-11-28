# FAKE_AUTH=true: login accepts any password for an existing user, so you can
# sign in as anyone while developing. Only honoured in development — the test
# suite shares backend/.env with the dev server and must keep checking
# passwords — and the app refuses to boot with it in production.
fake_auth = ActiveModel::Type::Boolean.new.cast(ENV.fetch('FAKE_AUTH', 'false'))

raise 'FAKE_AUTH must not be enabled in production' if fake_auth && Rails.env.production?

Rails.application.config.x.fake_auth = fake_auth && Rails.env.development?

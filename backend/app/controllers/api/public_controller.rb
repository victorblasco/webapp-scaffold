module Api
  # For endpoints anyone can call. `current_user` is the signed-in user when the
  # request carries a valid X-Auth header, and nil otherwise.
  class PublicController < AppController
    skip_before_action :authenticate_user
  end
end

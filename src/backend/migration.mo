module {
  type OldActor = {
    targetUrl : Text;
  };

  type NewActor = {
    redirectUrl : Text;
  };

  public func run(old : OldActor) : NewActor {
    let _ = old.targetUrl;
    { old with redirectUrl = "https://undefined" };
  };
};
